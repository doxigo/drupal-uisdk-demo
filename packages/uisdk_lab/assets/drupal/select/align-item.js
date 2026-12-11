import{a as t,k as l,l as u}from"../chunks/chunk-V4LHUZ3D.js";var c=[{value:"urgent",label:"Urgent"},{value:"high",label:"High"},{value:"medium",label:"Medium"},{value:"low",label:"Low"},{value:"none",label:"No priority"}];function r(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox default-checked>
            <ui-checkbox-indicator>${t(l,{"aria-hidden":"true"}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Align item with trigger
        </label>
      </div>
      <ui-field>
        <ui-field-label>Priority</ui-field-label>
        <ui-select default-value="medium">
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${t(u,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content align-item-with-trigger>
            ${c.map(i=>`
                  <ui-select-item value="${i.value}">
                    ${i.label}
                    <ui-select-item-indicator>${t(l,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
      </ui-field>
    </div>
  `);let a=e.querySelector("ui-select-content");e.querySelector("ui-checkbox").addEventListener("checkedchange",i=>{a.toggleAttribute("align-item-with-trigger",i.detail.value===!0)})}export{r as mount};
