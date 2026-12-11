import{a as e,k as t,l as b}from"../chunks/chunk-V4LHUZ3D.js";var l=[{value:"next",label:"Next.js"},{value:"sveltekit",label:"SvelteKit"},{value:"nuxt",label:"Nuxt"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"solidstart",label:"SolidStart"},{value:"qwik",label:"Qwik City"}];function u(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-combobox presentation="sheet">
      <div data-slot="stack">
        <ui-combobox-label>Framework</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Select a framework" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show frameworks">${e(b,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No frameworks found.</ui-combobox-empty>
        <ui-combobox-list>
          ${l.map(o=>`
                <ui-combobox-item value="${o.value}" label="${o.label}">
                  ${o.label}
                  <ui-combobox-item-indicator>${e(t,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `)}export{u as mount};
