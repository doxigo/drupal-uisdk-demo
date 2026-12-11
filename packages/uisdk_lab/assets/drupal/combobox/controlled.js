import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{a as t,k as i,l as u}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:"ar",label:"Argentina"},{value:"au",label:"Australia"},{value:"at",label:"Austria"},{value:"be",label:"Belgium"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark"},{value:"fi",label:"Finland"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"gr",label:"Greece"},{value:"jp",label:"Japan"},{value:"nl",label:"Netherlands"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"},{value:"ch",label:"Switzerland"}],b=a=>n.find(l=>l.value===a)?.label??a;function d(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="value">Choose Japan</button>
        <button type="button" data-action="open">Open</button>
      </div>
      <ui-combobox default-value="fr" debug>
        <div data-slot="stack">
          <ui-combobox-label>Country</ui-combobox-label>
          <div data-slot="row">
            <ui-combobox-input>
              <input placeholder="Search countries\u2026" />
            </ui-combobox-input>
            <ui-combobox-trigger>
              <button aria-label="Show countries">${t(u,{"aria-hidden":"true"}).outerHTML}</button>
            </ui-combobox-trigger>
          </div>
        </div>
        <ui-combobox-content hidden>
          <ui-combobox-empty>No countries found.</ui-combobox-empty>
          <ui-combobox-list>
            ${n.map(e=>`
                  <ui-combobox-item value="${e.value}" label="${e.label}">
                    ${e.label}
                    <ui-combobox-item-indicator>${t(i,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                  </ui-combobox-item>
                `).join("")}
          </ui-combobox-list>
        </ui-combobox-content>
      </ui-combobox>
    </div>
  `);let l=a.querySelector("ui-combobox");l.itemToLabel=e=>b(e),l.addEventListener("valuechange",e=>o(a,`value: ${e.detail.value} (${e.detail.reason})`)),l.addEventListener("querychange",e=>o(a,`query: \u201C${e.detail.value}\u201D (${e.detail.reason})`)),l.addEventListener("openchange",e=>o(a,`open: ${e.detail.value} (${e.detail.reason})`)),a.querySelector("[data-action=value]").addEventListener("click",()=>l.value="jp"),a.querySelector("[data-action=open]").addEventListener("click",()=>l.open=!0)}export{d as mount};
