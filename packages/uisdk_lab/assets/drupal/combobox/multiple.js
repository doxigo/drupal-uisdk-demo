import{a as t,k as b,l}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"next",label:"Next.js"},{value:"sveltekit",label:"SvelteKit"},{value:"nuxt",label:"Nuxt"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"solidstart",label:"SolidStart"},{value:"qwik",label:"Qwik City"}],u=o=>a.find(e=>e.value===o)?.label??o;function c(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox multiple default-value="next, astro">
      <div data-slot="stack">
        <ui-combobox-label>Frameworks</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-chips>
            <ui-combobox-input>
              <input placeholder="Add a framework\u2026" />
            </ui-combobox-input>
          </ui-combobox-chips>
          <ui-combobox-trigger>
            <button aria-label="Show frameworks">${t(l,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No frameworks found.</ui-combobox-empty>
        <ui-combobox-list>
          ${a.map(i=>`
                <ui-combobox-item value="${i.value}" label="${i.label}">
                  ${i.label}
                  <ui-combobox-item-indicator>${t(b,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">\xD7</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `);let e=o.querySelector("ui-combobox");e.itemToLabel=u}export{c as mount};
