const main = document.querySelector('.lab-main');
if (main) {
  for (const source of main.querySelectorAll('.lab-source')) {
    async function highlight() {
      if (!source.open) return;
      source.removeEventListener('toggle', highlight);
      const { highlightSource } = await import('../assets/highlight-twig.js');
      highlightSource(source.querySelector('code'));
    }
    source.addEventListener('toggle', highlight);
    highlight();
  }
  const variant = main.querySelector('#lab-variant');
  if (variant) {
    variant.addEventListener('change', () => variant.form.requestSubmit());
    variant.form.querySelector('button').hidden = true;
    variant.setAttribute('aria-description', 'Selecting a variant loads its preview.');
  }
  const filter = document.querySelector('#lab-filter');
  const links = [...document.querySelectorAll('#lab-links a')];
  filter.addEventListener('input', () => {
    const term = filter.value.trim().toLowerCase();
    for (const link of links) link.hidden = !link.textContent.toLowerCase().includes(term);
    document.querySelector('#lab-empty').hidden = links.some(link => !link.hidden);
  });

  const frame = main.querySelector('.lab-canvas');
  const host = frame.querySelector('.lab-example');
  const output = main.querySelector('#lab-event');
  for (const type of ['click', 'change', 'input', 'openchange', 'valuechange', 'select', 'pagechange']) {
    host.addEventListener(type, event => {
      const name = event.target.closest('[data-slot]')?.dataset.slot ?? event.target.localName;
      output.value = name + ' · ' + event.type;
    });
  }
  host.addEventListener('example-log', event => { output.value = event.detail; });
  document.addEventListener('click', event => {
    if (event.composedPath().includes(host) && event.target.closest('a[href="#"]')) event.preventDefault();
  });

  // Keep controls at their initial height when a demo expands, as on the docs site.
  const pin = () => {
    if (frame.style.paddingTop) return;
    frame.style.paddingTop = (host.getBoundingClientRect().top - frame.getBoundingClientRect().top - frame.clientTop) + 'px';
    frame.style.justifyContent = 'flex-start';
  };
  for (const type of ['pointerdown', 'keydown', 'focusin']) frame.addEventListener(type, pin, true);
  let width = frame.clientWidth;
  new ResizeObserver(() => {
    if (width !== frame.clientWidth) {
      width = frame.clientWidth;
      frame.style.paddingTop = '';
      frame.style.justifyContent = '';
    }
  }).observe(frame);

  if (main.dataset.demoScript) {
    if (main.dataset.view === 'drupal') {
      const tags = new Set([...host.querySelectorAll('[data-component-id^="uisdk:"]')].map(el => el.localName));
      await Promise.all([...tags].map(tag => customElements.whenDefined(tag)));
    }
    const demo = await import(main.dataset.demoScript);
    demo.mount(host);
  } else if (main.dataset.family === 'overlays') {
    const { toast } = await import(main.dataset.sdkBase + 'toast.js');
    host.querySelector('[data-lab-notify]').addEventListener('click', () => toast.success('Saved in the component lab'));
  }
  host.dataset.ready = 'true';
}
