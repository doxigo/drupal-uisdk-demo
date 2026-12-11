import"../chunks/popover-DJ9z5V6-.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import"../chunks/checkbox-CDxhCfLY.js";var n=[[`path`,{d:`M10 5H3`}],[`path`,{d:`M12 19H3`}],[`path`,{d:`M14 3v4`}],[`path`,{d:`M16 17v4`}],[`path`,{d:`M21 12h-9`}],[`path`,{d:`M21 19h-5`}],[`path`,{d:`M21 5h-7`}],[`path`,{d:`M8 10v4`}],[`path`,{d:`M8 12H3`}]],r=[{label:`Documents`,checked:!0},{label:`Images`,checked:!1},{label:`Shared with me`,checked:!0}],i=e(t,{"aria-hidden":`true`}).outerHTML,a=0;function o(t){let o=`popover-anchor-${++a}`;t.innerHTML=`
    <div data-slot="row">
      <input id="${o}" type="search" placeholder="Search files…" aria-label="Search files" />
      <ui-popover>
        <ui-popover-trigger>
          <button aria-label="Search filters">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-popover-trigger>
        <ui-popover-content anchor="#${o}" align="start" side-offset="8">
          <ui-popover-title>Filters</ui-popover-title>
          <ui-popover-description>Show only these kinds of files.</ui-popover-description>
          <div data-slot="stack">
            ${r.map(e=>`
                  <label data-slot="label">
                    <ui-checkbox${e.checked?` default-checked`:``}>
                      <ui-checkbox-indicator>${i}</ui-checkbox-indicator>
                    </ui-checkbox>
                    ${e.label}
                  </label>
                `).join(``)}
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
  `}export{o as mount};