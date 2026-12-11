import{a as l,k as t}from"../chunks/chunk-V4LHUZ3D.js";var o=[{label:"Write the release notes",done:!1},{label:"Update the changelog",done:!0},{label:"Tag the release",done:!1}];function c(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      ${o.map(a=>`
            <label data-slot="label">
              <ui-checkbox${a.done?" default-checked":""}>
                <ui-checkbox-indicator>
                  ${l(t,{"aria-hidden":"true"}).outerHTML}
                </ui-checkbox-indicator>
              </ui-checkbox>
              ${a.label}
            </label>
          `).join("")}
    </div>
  `)}export{c as mount};
