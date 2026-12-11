const assert = require('node:assert/strict');
const { before, after, test } = require('node:test');
const puppeteer = require('puppeteer-core');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const catalog = require('../catalog.json');
const demos = require('../assets/demos.json');

const origin = process.env.LAB_URL || 'http://127.0.0.1:41768/';
let browser;

before(async () => {
  const executablePath = process.env.CHROME_BIN;
  browser = await puppeteer.launch({
    ...(executablePath ? { executablePath } : { channel: 'chrome' }),
    headless: true,
    pipe: true,
  });
});

after(async () => browser?.close());

for (const [family, entry] of Object.entries(catalog)) {
  const variants = Object.entries(demos[family]?.variants ?? { local: null });
  for (const [index, [variant, demo]] of variants.entries()) {
    test(demo?.name ?? family, async () => {
      const page = await browser.newPage();
      page.setDefaultTimeout(7000);
      page.setDefaultNavigationTimeout(30000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('requestfailed', request => errors.push(request.url() + ': ' + request.failure()?.errorText));
      page.on('response', response => {
        if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) {
          errors.push(response.status() + ' ' + response.url());
        }
      });
      try {
        const url = new URL(origin);
        url.searchParams.set('component', family);
        if (index) url.searchParams.set('variant', variant);
        const expectedPath = `uisdk_lab/components/${family}/examples/${variant}.twig`;
        const expectedSource = readFileSync(join(__dirname, '../components', family, 'examples', variant + '.twig'), 'utf8');
        const upstreamPreview = demo && await comparePublishedMarkup(page, url, demo, expectedSource, expectedPath);
        assert.equal((await page.goto(url.href)).status(), 200);
        await page.waitForSelector('.lab-example[data-ready]');
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.$eval('.lab-main', main => main.dataset.family), family);
        if (demo) {
          assert.deepEqual(await page.$eval('.lab-canvas', previewAppearance), upstreamPreview, 'Rendered preview differs from upstream');
          assert.equal(await page.$eval('.lab-canvas', frame => frame.dataset.example), demo.name);
          assert.equal(await page.$eval('.lab-main', main => main.dataset.variantId), variant);
        }
        if (!index) {
          const parts = entry.parts.map(part => part.tag);
          await page.waitForFunction(tags => tags.every(tag => customElements.get(tag)), {}, parts);
          assert.ok(await page.$('.lab-example :is(' + parts.join(',') + ')'));
        }
        const source = '.lab-source code';
        assert.equal(await page.$eval('.lab-source summary .lab-source-path', el => el.innerText), expectedPath);
        const original = await page.$eval(source, code => code.textContent);
        assert.equal(original, expectedSource);
        await page.$eval('.lab-source', panel => { panel.open = true; });
        await page.waitForSelector(source + ' .token.punctuation');
        assert.equal(await page.$eval(source, code => code.textContent), original);
        assert.equal(await page.$(source + ' :not(span)'), null);
        if (family === 'button' && !index) {
          assert.ok(original.split('\n').some(line => line.trim() === '<button>Button</button>'));
          const colors = await page.$eval(source, code => ['.keyword', '.string', '.tag'].map(s => getComputedStyle(code.querySelector(s)).color));
          assert.equal(new Set(colors).size, colors.length);
        }
        await page.$eval('.lab-source', panel => { panel.open = false; });
        if (!index) {
          await page.waitForFunction(() => [...document.querySelectorAll('.lab-example img[src]')]
            .every(img => img.complete && img.naturalWidth > 0));
          await exercise(page, family);
        } else if (demo.name === 'command/virtualized') {
          const list = 'ui-command-list';
          await page.$eval(list, el => { el.scrollTop = el.scrollHeight / 2; });
          await page.waitForFunction(selector => {
            const el = document.querySelector(selector);
            const box = el.getBoundingClientRect();
            const rows = [...el.querySelectorAll('ui-command-item')];
            return rows.length > 0 && rows.length < 50 && rows[0].getBoundingClientRect().top <= box.top
              && rows.at(-1).getBoundingClientRect().bottom >= box.bottom;
          }, {}, list);
        } else if (demo.name === 'slider/range') {
          assert.deepEqual(await page.$eval('ui-slider', el => el.api.getValue()), [25, 50]);
        } else if (demo.name === 'otp-input/pattern') {
          await page.type('ui-otp-input input', 'G9Af');
          assert.equal(await page.$eval('ui-otp-input', el => el.value), '9Af');
        } else if (demo.name === 'resizable/storage') {
          await page.$eval('ui-resizable', el => el.api.setLayout([42, 58]));
          await page.reload();
          await page.waitForSelector('.lab-example[data-ready]');
          assert.deepEqual(await page.$eval('ui-resizable', el => el.api.getLayout()), [42, 58]);
        } else if (demo.name === 'toast/overlay-host') {
          await page.click('[aria-label="Delete Acme"]');
          await page.waitForSelector('[data-slot="alert-dialog-content"]', { visible: true });
          await page.click('ui-alert-dialog-close[value="confirm"] button');
          await page.waitForSelector('[aria-label="Delete Acme"]', { hidden: true });
        }
        assert.deepEqual(errors, []);
      } catch (error) {
        error.message = (demo?.name ?? family) + ': ' + error.message + (errors.length ? '\n' + errors.join('\n') : '');
        throw error;
      } finally {
        await page.close();
      }
    });
  }
}

async function exercise(page, family) {
  const slot = name => '[data-slot="' + name + '"]';
  const click = selector => page.locator(selector).click();
  const match = selector => page.waitForSelector(selector, { visible: true });
  const key = async (selector, key) => {
    await page.focus(selector);
    await page.keyboard.press(key);
  };
  const toggle = async (selector, attribute) => {
    const before = await page.$eval(selector, (el, name) => el.getAttribute(name), attribute);
    await click(selector);
    await page.waitForFunction((s, a, old) => document.querySelector(s).getAttribute(a) !== old, {}, selector, attribute, before);
  };
  switch (family) {
    case 'accordion': case 'collapsible':
      await click(slot(family + '-trigger') + '[aria-expanded="false"]');
      await match(slot(family + '-panel') + ':not([hidden])');
      break;
    case 'dialog': case 'alert-dialog': case 'drawer': case 'popover':
      await click(slot(family + '-trigger'));
      await match(slot(family + '-content'));
      await click(slot(family + '-close'));
      await page.waitForSelector(slot(family + '-content'), { hidden: true });
      break;
    case 'checkbox': {
      await page.setViewport({ width: 843, height: 989 });
      const label = '.lab-example label';
      const bounds = () => page.$eval(label, el => el.getBoundingClientRect().toJSON());
      const unchecked = await bounds();
      await click(label);
      await match('ui-checkbox[aria-checked="true"]');
      assert.deepEqual(await bounds(), unchecked, 'Checking the box moved its label');
      assert.ok(await page.$eval('ui-checkbox-indicator', el => {
        const box = el.closest('ui-checkbox').getBoundingClientRect();
        const mark = el.getBoundingClientRect();
        return mark.width > 0 && mark.width <= box.width && mark.height <= box.height
          && Math.abs(mark.x + mark.width / 2 - box.x - box.width / 2) < 1
          && Math.abs(mark.y + mark.height / 2 - box.y - box.height / 2) < 1;
      }), 'The check should fit in the center of the box');
      await key('ui-checkbox', 'Space');
      await match('ui-checkbox[aria-checked="false"]');
      assert.deepEqual(await bounds(), unchecked);
      break;
    }
    case 'switch': case 'toggle':
      await toggle(slot(family), family === 'toggle' ? 'aria-pressed' : 'aria-checked');
      break;
    case 'button':
      assert.ok(await page.$('ui-button[data-component-id="uisdk:button"]'));
      await click(slot('button'));
      assert.match(await page.$eval('#lab-event', e => e.value), /click/);
      break;
    case 'autocomplete': case 'combobox': case 'command':
      await page.type(slot(family + '-input'), family === 'command' ? 'cal' : family === 'combobox' ? 'next' : 'ap');
      await match(slot(family + '-item'));
      break;
    case 'calendar': {
      const heading = slot('calendar-heading');
      const before = await page.$eval(heading, e => e.textContent);
      await click(slot('calendar-next'));
      await page.waitForFunction((s, old) => document.querySelector(s).textContent !== old, {}, heading, before);
      break;
    }
    case 'carousel':
      for (const width of [843, 375]) {
        await page.setViewport({ width, height: 989 });
        const viewport = 'ui-carousel-viewport';
        assert.ok(await page.$eval('ui-carousel', el => {
          const slide = el.querySelector('ui-carousel-viewport').getBoundingClientRect();
          return [...el.querySelectorAll('button')].every(button => {
            const box = button.getBoundingClientRect();
            return (box.right <= slide.left + 1 || box.left >= slide.right - 1) && button.scrollWidth <= button.clientWidth + 1;
          });
        }), 'Carousel controls overlap the slides');
        await click(slot('carousel-next'));
        await page.waitForFunction(s => document.querySelector(s).scrollLeft >= document.querySelector(s).clientWidth - 1, {}, viewport);
        await click(slot('carousel-previous'));
        await page.waitForFunction(s => document.querySelector(s).scrollLeft <= 1, {}, viewport);
      }
      break;
    case 'date-picker':
      for (const width of [843, 375]) {
        await page.setViewport({ width, height: 989 });
        const trigger = slot('date-picker-trigger');
        const field = slot('date-picker-input');
        assert.ok(await page.$eval(field, input => Math.abs(input.getBoundingClientRect().height - input.closest('[data-slot="row"]').getBoundingClientRect().height) < 1));
        assert.ok(await page.$eval(trigger, button => button.getAttribute('aria-label') && button.querySelector('svg') && button.scrollWidth <= button.clientWidth + 1));
        await click(trigger);
        await match(slot('date-picker-content'));
        await click('ui-calendar-day[value="2026-10-18"]');
        await page.waitForSelector(slot('date-picker-content'), { hidden: true });
        assert.equal(await page.$eval('ui-date-picker', el => el.api.getValue()), '2026-10-18');
        await page.$eval(field, input => input.select());
        await page.keyboard.type('2026-10-16');
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => document.querySelector('ui-date-picker').api.getValue() === '2026-10-16');
      }
      break;
    case 'navigation-menu':
      await key(slot('navigation-menu-trigger'), 'ArrowDown');
      await match(slot('navigation-menu-link') + ':focus');
      await page.keyboard.press('Escape');
      await match(slot('navigation-menu-trigger') + ':focus');
      break;
    case 'menu': case 'menubar':
      if (family === 'menubar') family = 'menu';
      await click(slot(family + '-trigger'));
      await match(slot(family + '-content'));
      await page.keyboard.press('Escape');
      break;
    case 'date-input': case 'time-input': case 'slider': case 'resizable': case 'image-cropper': {
      const selector = { 'date-input': 'input[role="spinbutton"]', 'time-input': 'input[role="spinbutton"]', slider: 'input[role="slider"]', resizable: '[role="separator"][tabindex]', 'image-cropper': 'ui-image-cropper-selection' }[family];
      const read = e => JSON.stringify([e.value, e.getAttribute('aria-valuenow'), e.getAttribute('aria-valuetext'), e.getAttribute('style')]);
      const before = await page.$eval(selector, read);
      await key(selector, family.endsWith('-input') ? 'ArrowUp' : 'ArrowRight');
      assert.notEqual(await page.$eval(selector, read), before);
      break;
    }
    case 'field': case 'textarea': case 'input': case 'otp-input': case 'token-input': {
      const selector = { field: 'ui-field input', textarea: '.lab-example textarea', input: '.lab-example input', 'otp-input': 'ui-otp-input input', 'token-input': '[contenteditable="true"]' }[family];
      await page.type(selector, '1234');
      assert.match(await page.$eval(selector, el => el.value ?? el.textContent), /1234/);
      break;
    }
    case 'file-input':
      await page.$eval('input[type="file"]', input => {
        const transfer = new DataTransfer();
        transfer.items.add(new File(['test'], 'example.txt', { type: 'text/plain' }));
        input.files = transfer.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await match('[data-file="name"]');
      assert.equal(await page.$eval('[data-file="name"]', e => e.textContent.trim()), 'example.txt');
      break;
    case 'hover-card': case 'tooltip':
      await page.hover(slot(family + '-trigger'));
      await match(slot(family + '-content'));
      break;
    case 'radio': case 'listbox': case 'rating': case 'segmented-control': case 'label': {
      const selector = { radio: 'ui-radio[value="express"]', listbox: 'ui-listbox-item[value="billing"]', rating: 'ui-rating-radio[value="4"]', 'segmented-control': 'ui-segmented-control-item[value="grid"]', label: 'ui-radio[value="express"]' }[family];
      await click(selector);
      await match(selector + (family === 'listbox' ? '[aria-selected="true"]' : '[aria-checked="true"]'));
      break;
    }
    case 'meter': case 'progress':
      await match('ui-' + family + '[aria-valuenow="' + (family === 'meter' ? 68 : 60) + '"]');
      break;
    case 'number-input':
      await click(slot('number-input-increment'));
      assert.equal(await page.$eval(slot('number-input-control'), el => el.value), '2');
      break;
    case 'overlays': case 'toast':
      await click('.lab-example button');
      await page.waitForFunction(text => [...document.querySelectorAll('ui-toast-title')].some(el => el.textContent.includes(text)), {}, family === 'toast' ? 'Event created' : 'Saved');
      break;
    case 'pagination':
      await click(slot('pagination-next'));
      assert.equal(await page.$eval('ui-pagination [aria-current="page"]', el => el.textContent.trim()), '2');
      break;
    case 'password-input':
      await click(slot('password-input-toggle'));
      await match('ui-password-input input[type="text"]');
      break;
    case 'preferences':
      await click('button[data-value="grid"]');
      await match('ui-preferences[data-view="grid"] ul');
      break;
    case 'scroll-area':
      await page.$eval('ui-scroll-area-viewport', el => { el.scrollTop = 40; });
      assert.ok(await page.$eval('ui-scroll-area-viewport', el => el.scrollTop > 0));
      break;
    case 'select':
      await click(slot('select-trigger'));
      await click('ui-select-item[value="editor"]');
      assert.match(await page.$eval(slot('select-value'), el => el.textContent), /Editor/i);
      break;
    case 'tabs':
      await click('ui-tabs-tab[value="password"] button');
      await match('ui-tabs-panel[value="password"][role="tabpanel"]');
      break;
    case 'toolbar':
      await key('button[aria-label="Bold"]', 'ArrowRight');
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label') === 'Italic'), true);
      break;
    case 'tree':
      await key('ui-tree-item[value="components"]', 'ArrowRight');
      await match('ui-tree-item[value="components"][aria-expanded="true"]');
      break;
    case 'trigger-menu':
      await page.type('.lab-example textarea', '@');
      await click('ui-trigger-menu-item[value="ines"]');
      assert.match(await page.$eval('.lab-example textarea', el => el.value), /In.s|ines/i);
      break;
    case 'waterfall':
      await match('[role="gridcell"][aria-label*="410 ms"]');
      break;
    case 'color-picker':
      await match('input[aria-label="Color"]');
      assert.equal(await page.$eval('input[aria-label="Color"]', el => el.value), '#0ea5e9');
      break;
    case 'separator': case 'timeline': case 'avatar':
      await match({ separator: '[role="separator"]', timeline: 'ui-timeline [role="listitem"]', avatar: 'ui-avatar img' }[family]);
      break;
    default:
      throw new Error('Add a browser check for this SDK family');
  }
}

test('accordion headings follow the reading direction and the alert dialog trigger is centered', async () => {
  const page = await browser.newPage();
  try {
    for (const width of [1346, 375]) {
      await page.setViewport({ width, height: 900 });
      await page.goto(new URL('?component=accordion&variant=basic', origin).href);
      await page.waitForSelector('.lab-example[data-ready]');
      for (const dir of ['ltr', 'rtl']) {
        await page.evaluate(dir => { document.documentElement.dir = dir; }, dir);
        const headings = await page.$$eval('[data-slot="accordion-trigger"]', buttons => buttons.map(button => {
          const icon = button.querySelector('svg');
          const text = [...button.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
          const range = document.createRange();
          range.selectNodeContents(text);
          const label = range.getBoundingClientRect();
          const chevron = icon.getBoundingClientRect();
          const gap = button.matches(':dir(rtl)') ? chevron.left - label.right : label.left - chevron.right;
          return { gap, rotate: getComputedStyle(icon).rotate, open: button.ariaExpanded === 'true' };
        }));
        assert.equal(headings.length, 3);
        for (const heading of headings) {
          assert.ok(heading.gap >= 0 && heading.gap <= 16, 'Chevron and heading should be adjacent');
          assert.equal(heading.rotate, heading.open ? '0deg' : dir === 'rtl' ? '90deg' : '-90deg');
        }
      }
      await page.goto(new URL('?component=alert-dialog&variant=basic', origin).href);
      await page.waitForSelector('.lab-example[data-ready]');
      assert.ok(await page.$eval('[data-slot="alert-dialog-trigger"]', trigger => {
        const button = trigger.getBoundingClientRect();
        const canvas = trigger.closest('.lab-canvas').getBoundingClientRect();
        return Math.abs(button.left + button.width / 2 - canvas.left - canvas.width / 2) <= 1
          && Math.abs(button.top + button.height / 2 - canvas.top - canvas.height / 2) <= 1;
      }), 'Delete Project should be centered in the preview');
    }
  } finally {
    await page.close();
  }
});

test('the default button uses the published demo sizing in both renderers', async () => {
  const page = await browser.newPage();
  try {
    const url = new URL('?component=button&variant=basic', origin);
    await page.goto(url.href);
    const button = '.lab-example [data-slot="button"]';
    await page.waitForSelector(button);
    const sizing = el => {
      const style = getComputedStyle(el);
      return [style.height, style.fontSize, style.paddingInlineStart, style.borderTopLeftRadius];
    };
    const publishedSizing = ['34px', '14px', '14px', '0px'];
    assert.deepEqual(await page.$eval(button, sizing), publishedSizing);
    assert.equal(await page.$('link[href*="/css/tailwind.css"]'), null);
    await Promise.all([page.waitForNavigation(), page.click('.lab-views a[href*="view=upstream"]')]);
    await page.waitForSelector(button);
    assert.deepEqual(await page.$eval(button, sizing), publishedSizing);
    assert.equal(await page.$('link[href*="/css/tailwind.css"]'), null);
    assert.equal(await page.$eval('#lab-variant', el => el.value), 'basic');
  } finally {
    await page.close();
  }
});

test('catalog navigation and mobile layout', async () => {
  const page = await browser.newPage();
  try {
    await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
    const url = new URL(origin);
    url.searchParams.set('component', 'unknown');
    await page.goto(url.href);
    assert.match(await page.title(), /Accordion.*UI SDK Lab/);
    await page.type('#lab-filter', 'no matches');
    await page.waitForSelector('#lab-empty', { visible: true });
    await page.$eval('#lab-filter', input => { input.value = ''; });
    await page.type('#lab-filter', 'dialog');
    assert.equal(await page.$$eval('#lab-links a:not([hidden])', links => links.length), 2);
    const link = '#lab-links a[href*="component=dialog#"]';
    await Promise.all([page.waitForNavigation(), page.click(link)]);
    assert.match(await page.title(), /Dialog.*UI SDK Lab/);
    await page.click('.lab-source summary');
    await page.waitForSelector('.lab-source pre', { visible: true });
    assert.ok(await page.$eval('.lab-source code', el => {
      const code = getComputedStyle(el);
      const panel = getComputedStyle(el.parentElement);
      return code.backgroundColor === 'rgba(0, 0, 0, 0)' && code.color === panel.color;
    }), 'A code line should inherit its text color and show the panel background');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.locator('[data-slot="dialog-trigger"]').click();
    await page.waitForSelector('[data-slot="dialog-content"]', { visible: true });
  } finally {
    await page.close();
  }
});

test('switch variants and renderers at mobile width', async () => {
  const page = await browser.newPage();
  try {
    await page.setViewport({ width: 375, height: 812 });
    const url = new URL('?component=meter&variant=unknown&view=upstream', origin);
    await page.goto(url.href);
    assert.equal(await page.$eval('#lab-variant', el => el.value), 'basic');
    assert.equal(await page.$eval('.lab-variant button', el => el.hidden), true);
    await Promise.all([page.waitForNavigation(), page.select('#lab-variant', 'format')]);
    assert.equal(await page.$eval('.lab-canvas', el => el.dataset.example), 'meter/format');
    assert.equal(await page.$eval('.lab-main', el => el.dataset.view), 'upstream');
    await Promise.all([page.waitForNavigation(), page.click('.lab-views a:first-child')]);
    await Promise.all([page.waitForNavigation(), page.click('.lab-test > header > a')]);
    assert.equal(await page.$eval('.lab-main', el => el.dataset.view), 'drupal');
    assert.equal(await page.$eval('#lab-variant', el => el.value), 'format');
    await Promise.all([page.waitForNavigation(), page.select('#lab-variant', 'basic')]);
    assert.equal(await page.$eval('.lab-source-path', el => el.textContent), 'uisdk_lab/components/meter/examples/basic.twig');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally {
    await page.close();
  }
});

test('switch variants with JavaScript disabled', async () => {
  const page = await browser.newPage();
  try {
    await page.setJavaScriptEnabled(false);
    await page.goto(new URL('?component=alert-dialog', origin).href);
    await page.select('#lab-variant', 'controlled');
    await Promise.all([page.waitForNavigation(), page.click('.lab-variant button')]);
    assert.equal(await page.$eval('.lab-source-path', el => el.textContent), 'uisdk_lab/components/alert-dialog/examples/controlled.twig');
  } finally {
    await page.close();
  }
});

async function previewAppearance(frame) {
  await document.fonts.ready;
  await Promise.all([...frame.querySelectorAll('img[src]')].map(img => img.decode()));
  const chips = frame.querySelector('ui-combobox-chips-overflow')?.parentElement;
  if (chips) {
    // The SDK fits chips over successive ResizeObserver and animation frames.
    let previous;
    let stableFrames = 0;
    const deadline = performance.now() + 3000;
    while (stableFrames < 4) {
      await new Promise(requestAnimationFrame);
      const visible = [...chips.querySelectorAll('ui-combobox-chip')].filter(el => !el.hidden).length;
      stableFrames = visible === previous ? stableFrames + 1 : 0;
      previous = visible;
      if (performance.now() > deadline) throw new Error('Chip layout did not settle');
    }
  }
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  for (const animation of frame.getAnimations({ subtree: true })) {
    if (animation instanceof CSSTransition) animation.finish();
  }
  const canvas = getComputedStyle(frame);
  const slots = [...frame.querySelectorAll('[data-slot]')];
  const visible = await new Promise(resolve => {
    if (!slots.length) return resolve([]);
    const observer = new IntersectionObserver(entries => {
      observer.disconnect();
      resolve(entries.filter(({ intersectionRect: box }) => box.width > 0 && box.height > 0).map(entry => entry.target));
    }, { root: frame });
    slots.forEach(el => observer.observe(el));
  });
  return {
    frame: [canvas.justifyContent, canvas.alignItems, canvas.minHeight, getComputedStyle(frame.querySelector('.lab-example')).alignItems],
    parts: visible.map(el => {
      const css = getComputedStyle(el);
      return [el.dataset.slot, css.boxSizing, css.display, css.color, css.backgroundColor, css.fontSize, css.fontWeight,
        css.lineHeight, css.padding, css.gap, css.borderRadius, css.boxShadow, css.alignItems, css.justifyContent];
    }),
  };
}

async function comparePublishedMarkup(page, url, demo, expectedSource, expectedPath) {
  const upstream = new URL(url);
  upstream.searchParams.set('view', 'upstream');
  const capture = await page.evaluateOnNewDocument(() => {
    const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    Object.defineProperty(Element.prototype, 'innerHTML', {
      ...descriptor,
      set(html) {
        if (this.classList.contains('lab-example')) window.publishedMarkup ??= html;
        descriptor.set.call(this, html);
      },
    });
    const replaceChildren = Element.prototype.replaceChildren;
    Element.prototype.replaceChildren = function (...nodes) {
      if (this.classList.contains('lab-example')) window.publishedMarkup ??= nodes.map(n => n.outerHTML).join('');
      return replaceChildren.apply(this, nodes);
    };
  });
  assert.equal((await page.goto(upstream.href)).status(), 200);
  await page.removeScriptToEvaluateOnNewDocument(capture.identifier);
  await page.waitForSelector('.lab-example[data-ready]');
  assert.equal(await page.$eval('.lab-main', main => main.dataset.view), 'upstream');
  assert.equal(await page.$eval('.lab-canvas', frame => frame.dataset.example), demo.name);
  assert.equal(await page.$eval('.lab-source summary .lab-source-path', el => el.innerText), expectedPath);
  assert.equal(await page.$eval('.lab-source code', code => code.textContent), expectedSource);
  const result = await page.evaluate(async (drupalURL, name) => {
    const region = document.querySelector('.lab-example');
    const raw = document.createElement('template');
    if (!window.publishedMarkup) throw new Error('Published demo did not write its initial markup');
    raw.innerHTML = window.publishedMarkup.replace(/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}/gi, 'uisdk-' + name.replace('/', '-'));

    const response = await fetch(drupalURL);
    if (!response.ok) throw new Error('Drupal returned HTTP ' + response.status);
    const server = new DOMParser().parseFromString(await response.text(), 'text/html').querySelector('.lab-example');
    const normalize = node => {
      if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().replace(/\s+/g, ' ');
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      if (node.localName.startsWith('ui-') && node.closest('.lab-example') === server && !node.hasAttribute('data-component-id')) {
        throw new Error(node.localName + ' was not rendered by Drupal SDC');
      }
      const attributes = [...node.attributes].filter(a => a.name !== 'data-component-id').map(a => [a.name, a.value]).sort();
      return [node.localName, attributes, children(node.content ?? node)];
    };
    const children = node => [...node.childNodes].map(normalize).filter(Boolean);
    return { reference: children(raw.content), drupal: children(server), running: region.childElementCount };
  }, url.href, demo.name);
  assert.ok(result.running > 0);
  assert.deepEqual(result.drupal, result.reference, 'Server-rendered Twig differs from the published demo markup');
  return page.$eval('.lab-canvas', previewAppearance);
}

for (const [variant, control] of Object.entries({
  'forms-alerts': '.fm-al-group',
  'forms-cabin': '.fm-cabins',
  'forms-requests': '.fm-req',
})) {
  test('Sink comparison: ' + variant, async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    try {
      await page.setViewport({ width: 375, height: 812 });
      const url = new URL('?component=sink&variant=' + variant, origin);
      const path = 'components/sink/examples/' + variant + '.twig';
      const source = readFileSync(join(__dirname, '..', path), 'utf8');
      let drupalSize;
      for (const upstream of [false, true]) {
        if (upstream) {
          await Promise.all([page.waitForNavigation(), page.click('.lab-views a[href*="view=upstream"]')]);
        } else {
          assert.equal((await page.goto(url.href)).status(), 200);
        }
        await page.waitForSelector(control + '[data-slot]');
        assert.equal(await page.$eval('#lab-variant', el => el.value), variant);
        assert.equal(await page.$eval('.lab-heading a', a => a.href), 'https://ui-sdk.dev/sink#' + variant);
        assert.equal(await page.$eval('.lab-source-path', el => el.textContent), 'uisdk_lab/' + path);
        await page.click('.lab-source summary');
        await page.waitForSelector('#lab-twig .token.keyword');
        assert.equal(await page.$eval('#lab-twig code', el => el.textContent), source);
        await page.click('.lab-source summary');
        if (variant !== 'forms-cabin') {
          const behavior = variant === 'forms-alerts' ? 'alerts.js' : 'requests.js';
          const code = '[data-language="javascript"]';
          await page.click('.lab-source:has(' + code + ') summary');
          await page.waitForSelector(code + ' .token.keyword');
          assert.equal(await page.$eval(code, el => el.textContent), readFileSync(join(__dirname, '../components/sink', behavior), 'utf8'));
          await page.click('.lab-source:has(' + code + ') summary');
        }
        const requests = await page.evaluate(() => performance.getEntriesByType('resource').map(e => e.name));
        assert.equal(requests.some(r => r.includes('sink-reference.js')), upstream);
        assert.equal(await page.$('.sink-stage [data-component-id^="uisdk:"]') !== null, !upstream);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        const size = await page.$eval(control, el => {
          const {width, height} = el.getBoundingClientRect();
          return [Math.round(width), Math.round(height)];
        });
        if (upstream) assert.deepEqual(size, drupalSize);
        else drupalSize = size;

        if (variant === 'forms-alerts') {
          const parent = '.fm-al-parent [role="checkbox"]';
          assert.equal(await page.$eval(parent, el => el.getAttribute('aria-checked')), 'mixed');
          await page.click('.fm-al-parent');
          await page.waitForFunction(() => document.querySelector('.fm-al-count').textContent.trim() === '4 of 4');
          await page.click('.fm-alerts-save');
          await page.waitForSelector('.fm-alerts-save[data-pending]');
          await page.waitForFunction(() => document.querySelector('.fm-alerts-save').innerText.trim() === 'Preferences saved');
          await page.click('.fm-quiet');
          await page.waitForFunction(() => document.querySelector('.fm-alerts-save').innerText.trim() === 'Save preferences');
        } else if (variant === 'forms-cabin') {
          const selected = '.fm-cabin:has([aria-checked="true"]) .fm-cabin-name';
          assert.equal(await page.$eval(selected, el => el.textContent), 'Premium');
          await page.click('.fm-cabin:last-child');
          assert.equal(await page.$eval(selected, el => el.textContent), 'Business');
          await page.focus('.fm-cabin:last-child [role="radio"]');
          await page.keyboard.press('ArrowLeft');
          assert.equal(await page.$eval(selected, el => el.textContent), 'Premium');
        } else {
          const button = '.fm-chip';
          assert.equal(await page.$eval('.fm-req-count', el => el.textContent), '39/200');
          await page.click(button);
          assert.equal(await page.$eval(button, el => el.disabled), true);
          const note = await page.$eval('.fm-req-area', el => el.value);
          assert.ok(note.endsWith(' Late check-in.'));
          assert.equal(await page.$eval('.fm-req-count', el => el.textContent), note.length + '/200');
          await page.focus('.fm-req-area');
          await page.keyboard.press('End');
          await page.keyboard.type('x'.repeat(205));
          assert.equal(await page.$eval('.fm-req-count', el => el.textContent), '200/200');
        }
      }
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  });
}

test('Sink navigation and server-rendered Twig with JavaScript disabled', async () => {
  const page = await browser.newPage();
  try {
    await page.setJavaScriptEnabled(false);
    await page.goto(origin);
    await Promise.all([page.waitForNavigation(), page.click('.lab-sink-link')]);
    assert.equal(await page.$eval('#lab-variant', el => el.value), 'forms-alerts');
    await page.select('#lab-variant', 'forms-cabin');
    await Promise.all([page.waitForNavigation(), page.click('.lab-variant button')]);
    assert.equal(await page.$$eval('.fm-cabin', cards => cards.length), 3);
    await page.click('.lab-source summary');
    assert.match(await page.$eval('#lab-twig code', el => el.innerText), /uisdk:radio-group/);
    await Promise.all([page.waitForNavigation(), page.click('.lab-parts a')]);
    assert.equal(await page.$eval('.lab-main', el => el.dataset.family), 'radio');
  } finally {
    await page.close();
  }
});
