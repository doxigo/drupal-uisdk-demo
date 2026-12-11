import{a as b}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as t,l}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"next",label:"Next.js"},{value:"sveltekit",label:"SvelteKit"},{value:"nuxt",label:"Nuxt"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"solidstart",label:"SolidStart"},{value:"qwik",label:"Qwik City"}];function n(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Framework</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Select a framework" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show frameworks">${i(l,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No frameworks found.</ui-combobox-empty>
        <ui-combobox-list>
          ${a.map(o=>`
                <ui-combobox-item value="${o.value}" label="${o.label}">
                  ${o.label}
                  <ui-combobox-item-indicator keep-mounted>${i(t,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `),e.querySelector("ui-combobox").addEventListener("openchangecomplete",o=>b(e,o.detail.value?"Finished opening":"Finished closing"))}export{n as mount};
