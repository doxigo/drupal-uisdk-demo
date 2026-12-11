import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`next`,label:`Next.js`},{value:`sveltekit`,label:`SvelteKit`},{value:`nuxt`,label:`Nuxt`},{value:`remix`,label:`Remix`},{value:`astro`,label:`Astro`},{value:`solidstart`,label:`SolidStart`},{value:`qwik`,label:`Qwik City`}],i=e=>r.find(t=>t.value===e)?.label??e;function a(a){a.innerHTML=`
    <ui-combobox multiple default-value="next, astro">
      <div data-slot="stack">
        <ui-combobox-label>Frameworks</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-chips>
            <ui-combobox-input>
              <input placeholder="Add a framework…" />
            </ui-combobox-input>
          </ui-combobox-chips>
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
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">×</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `;let o=a.querySelector(`ui-combobox`);o.itemToLabel=i}export{a as mount};