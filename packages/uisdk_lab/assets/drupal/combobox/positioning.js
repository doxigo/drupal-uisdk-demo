import{a as o,k as a,l as c}from"../chunks/chunk-V4LHUZ3D.js";var b=[{value:"next",label:"Next.js"},{value:"sveltekit",label:"SvelteKit"},{value:"nuxt",label:"Nuxt"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"solidstart",label:"SolidStart"},{value:"qwik",label:"Qwik City"}],r=[{value:"top",label:"Top"},{value:"right",label:"Right"},{value:"bottom",label:"Bottom"},{value:"left",label:"Left"}],s=[{value:"start",label:"Start"},{value:"center",label:"Center"},{value:"end",label:"End"}],n=(t,i,e,l)=>`
  <ui-select data-control="${t}" default-value="${l}">
    <ui-select-label>${i}</ui-select-label>
    <ui-select-trigger>
      <button>
        <ui-select-value></ui-select-value>
        ${o(c,{"aria-hidden":"true"}).outerHTML}
      </button>
    </ui-select-trigger>
    <ui-select-content hidden>
      ${e.map(u=>`
            <ui-select-item value="${u.value}">
              ${u.label}
              <ui-select-item-indicator>${o(a,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
            </ui-select-item>
          `).join("")}
    </ui-select-content>
  </ui-select>
`;function m(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${n("side","Side",r,"bottom")}
        ${n("align","Align",s,"start")}
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>
              ${o(a,{"aria-hidden":"true"}).outerHTML}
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
              ${b.map(e=>`
                    <ui-combobox-item value="${e.value}" label="${e.label}">
                      ${e.label}
                      <ui-combobox-item-indicator>${o(a,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                    </ui-combobox-item>
                  `).join("")}
            </ui-combobox-list>
          </ui-combobox-content>
        </ui-combobox>
      </div>
    </div>
  `);let i=t.querySelector("ui-combobox-content");for(let e of t.querySelectorAll("ui-select"))e.addEventListener("valuechange",l=>{l.detail.value&&i.setAttribute(e.dataset.control,String(l.detail.value))});t.querySelector("ui-checkbox").addEventListener("checkedchange",e=>{e.detail.value===!0?i.setAttribute("anchor","#combobox-positioning-box"):i.removeAttribute("anchor")})}export{m as mount};
