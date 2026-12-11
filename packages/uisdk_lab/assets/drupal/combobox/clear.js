import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as l,l as b,wa as u}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:"next",label:"Next.js"},{value:"sveltekit",label:"SvelteKit"},{value:"nuxt",label:"Nuxt"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"solidstart",label:"SolidStart"},{value:"qwik",label:"Qwik City"}],m=o=>n.find(t=>t.value===o)?.label??o;function s(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox default-value="sveltekit">
      <div data-slot="stack">
        <ui-combobox-label>Framework</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Select a framework" />
          </ui-combobox-input>
          <ui-combobox-clear>
            <button aria-label="Clear framework">${i(u,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-clear>
          <ui-combobox-trigger>
            <button aria-label="Show frameworks">${i(b,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No frameworks found.</ui-combobox-empty>
        <ui-combobox-list>
          ${n.map(e=>`
                <ui-combobox-item value="${e.value}" label="${e.label}">
                  ${e.label}
                  <ui-combobox-item-indicator>${i(l,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `);let t=o.querySelector("ui-combobox");t.itemToLabel=e=>m(e),t.addEventListener("valuechange",e=>{let{value:a,reason:c}=e.detail;r(o,`${a?m(a):"Cleared"} (${c})`)})}export{s as mount};
