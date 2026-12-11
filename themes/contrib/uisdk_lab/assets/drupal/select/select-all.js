import{T as u,a as e,k as t,l as a}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"us-east",label:"US East"},{value:"us-west",label:"US West"},{value:"europe",label:"Europe"},{value:"asia-pacific",label:"Asia Pacific"},{value:"south-america",label:"South America"}];function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-field-label>Regions</ui-field-label>
      <ui-select multiple default-value="us-east, europe, asia-pacific" placeholder="Select regions">
        <ui-select-trigger>
          <button>
            <ui-select-value max-labels="2"></ui-select-value>
            ${e(a,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-select-all>
            Select all
            ${e(t,{"aria-hidden":"true"}).outerHTML}
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </ui-select-select-all>
          <ui-select-separator></ui-select-separator>
          ${s.map(l=>`
                <ui-select-item value="${l.value}">
                  ${l.label}
                  <ui-select-item-indicator>${e(t,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join("")}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `),i.querySelector("ui-select-value").getMoreLabel=l=>`${l} more`}export{r as mount};
