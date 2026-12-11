import{a as e,ha as a,k as r}from"../chunks/chunk-V4LHUZ3D.js";var l=[{label:"Documents",checked:!0},{label:"Images",checked:!1},{label:"Shared with me",checked:!0}],c=e(r,{"aria-hidden":"true"}).outerHTML,p=0;function u(o){let t=`popover-anchor-${++p}`;o.hasChildNodes()||(o.innerHTML=`
    <div data-slot="row">
      <input id="${t}" type="search" placeholder="Search files\u2026" aria-label="Search files" />
      <ui-popover>
        <ui-popover-trigger>
          <button aria-label="Search filters">${e(a,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-popover-trigger>
        <ui-popover-content anchor="#${t}" align="start" side-offset="8">
          <ui-popover-title>Filters</ui-popover-title>
          <ui-popover-description>Show only these kinds of files.</ui-popover-description>
          <div data-slot="stack">
            ${l.map(i=>`
                  <label data-slot="label">
                    <ui-checkbox${i.checked?" default-checked":""}>
                      <ui-checkbox-indicator>${c}</ui-checkbox-indicator>
                    </ui-checkbox>
                    ${i.label}
                  </label>
                `).join("")}
          </div>
          <div data-slot="row">
            <ui-popover-close>
              <button>Cancel</button>
            </ui-popover-close>
            <ui-popover-close>
              <button data-variant="solid">Apply</button>
            </ui-popover-close>
          </div>
        </ui-popover-content>
      </ui-popover>
    </div>
  `)}export{u as mount};
