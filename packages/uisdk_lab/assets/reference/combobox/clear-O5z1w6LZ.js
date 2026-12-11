import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/x-B0bUUmIE.js";import{log as i}from"../shared/log-DJU3a264.js";var a=[{value:`next`,label:`Next.js`},{value:`sveltekit`,label:`SvelteKit`},{value:`nuxt`,label:`Nuxt`},{value:`remix`,label:`Remix`},{value:`astro`,label:`Astro`},{value:`solidstart`,label:`SolidStart`},{value:`qwik`,label:`Qwik City`}],o=e=>a.find(t=>t.value===e)?.label??e;function s(s){s.innerHTML=`
    <ui-combobox default-value="sveltekit">
      <div data-slot="stack">
        <ui-combobox-label>Framework</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Select a framework" />
          </ui-combobox-input>
          <ui-combobox-clear>
            <button aria-label="Clear framework">${e(r,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-clear>
          <ui-combobox-trigger>
            <button aria-label="Show frameworks">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No frameworks found.</ui-combobox-empty>
        <ui-combobox-list>
          ${a.map(n=>`
                <ui-combobox-item value="${n.value}" label="${n.label}">
                  ${n.label}
                  <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join(``)}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `;let c=s.querySelector(`ui-combobox`);c.itemToLabel=e=>o(e),c.addEventListener(`valuechange`,e=>{let{value:t,reason:n}=e.detail;i(s,`${t?o(t):`Cleared`} (${n})`)})}export{s as mount};