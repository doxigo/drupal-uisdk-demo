import"../chunks/combobox-DhS9cUL5.js";import"../chunks/select-BD3qzeJx.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`next`,label:`Next.js`},{value:`sveltekit`,label:`SvelteKit`},{value:`nuxt`,label:`Nuxt`},{value:`remix`,label:`Remix`},{value:`astro`,label:`Astro`},{value:`solidstart`,label:`SolidStart`},{value:`qwik`,label:`Qwik City`}],i=[{value:`top`,label:`Top`},{value:`right`,label:`Right`},{value:`bottom`,label:`Bottom`},{value:`left`,label:`Left`}],a=[{value:`start`,label:`Start`},{value:`center`,label:`Center`},{value:`end`,label:`End`}],o=(r,i,a,o)=>`
  <ui-select data-control="${r}" default-value="${o}">
    <ui-select-label>${i}</ui-select-label>
    <ui-select-trigger>
      <button>
        <ui-select-value></ui-select-value>
        ${e(n,{"aria-hidden":`true`}).outerHTML}
      </button>
    </ui-select-trigger>
    <ui-select-content hidden>
      ${a.map(n=>`
            <ui-select-item value="${n.value}">
              ${n.label}
              <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
            </ui-select-item>
          `).join(``)}
    </ui-select-content>
  </ui-select>
`;function s(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${o(`side`,`Side`,i,`bottom`)}
        ${o(`align`,`Align`,a,`start`)}
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </ui-checkbox-indicator>
          </ui-checkbox>
          Anchor to the box
        </label>
      </div>
      <div id="combobox-positioning-box" data-slot="card">
        <ui-combobox>
          <ui-combobox-input>
            <input aria-label="Framework" placeholder="Framework" />
          </ui-combobox-input>
          <ui-combobox-content hidden side="bottom" align="start" side-offset="10" align-offset="0" collision-padding="16">
            <ui-combobox-empty>No frameworks found.</ui-combobox-empty>
            <ui-combobox-list>
              ${r.map(n=>`
                    <ui-combobox-item value="${n.value}" label="${n.label}">
                      ${n.label}
                      <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                    </ui-combobox-item>
                  `).join(``)}
            </ui-combobox-list>
          </ui-combobox-content>
        </ui-combobox>
      </div>
    </div>
  `;let s=n.querySelector(`ui-combobox-content`);for(let e of n.querySelectorAll(`ui-select`))e.addEventListener(`valuechange`,t=>{t.detail.value&&s.setAttribute(e.dataset.control,String(t.detail.value))});n.querySelector(`ui-checkbox`).addEventListener(`checkedchange`,e=>{e.detail.value===!0?s.setAttribute(`anchor`,`#combobox-positioning-box`):s.removeAttribute(`anchor`)})}export{s as mount};