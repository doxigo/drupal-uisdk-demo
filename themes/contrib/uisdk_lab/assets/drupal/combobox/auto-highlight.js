import{a as l,k as o,l as i}from"../chunks/chunk-V4LHUZ3D.js";var b=[{value:"ar",label:"Argentina"},{value:"au",label:"Australia"},{value:"at",label:"Austria"},{value:"be",label:"Belgium"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark"},{value:"fi",label:"Finland"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"gr",label:"Greece"},{value:"jp",label:"Japan"},{value:"nl",label:"Netherlands"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"},{value:"ch",label:"Switzerland"}];function t(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-combobox auto-highlight>
      <div data-slot="stack">
        <ui-combobox-label>Country</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Type \u201Csw\u201D and press Enter" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show countries">${l(i,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No countries found.</ui-combobox-empty>
        <ui-combobox-list>
          ${b.map(e=>`
                <ui-combobox-item value="${e.value}" label="${e.label}">
                  ${e.label}
                  <ui-combobox-item-indicator>${l(o,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `)}export{t as mount};
