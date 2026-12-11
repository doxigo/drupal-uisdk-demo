import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`next`,label:`Next.js`},{value:`sveltekit`,label:`SvelteKit`},{value:`nuxt`,label:`Nuxt`},{value:`remix`,label:`Remix`},{value:`astro`,label:`Astro`},{value:`solidstart`,label:`SolidStart`},{value:`qwik`,label:`Qwik City`}];function i(i){i.innerHTML=`
    <ui-combobox presentation="sheet">
      <div data-slot="stack">
        <ui-combobox-label>Framework</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Select a framework" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show frameworks">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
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
  `}export{i as mount};