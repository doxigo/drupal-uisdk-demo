import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a,k as r}from"../chunks/chunk-V4LHUZ3D.js";function b(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>
              ${a(r,{"aria-hidden":"true"}).outerHTML}
            </ui-checkbox-indicator>
          </ui-checkbox>
          Open
        </label>
      </div>
      <ui-tooltip>
        <ui-tooltip-trigger><button>Export</button></ui-tooltip-trigger>
        <ui-tooltip-content>Download as CSV</ui-tooltip-content>
      </ui-tooltip>
    </div>
  `);let d=t.querySelector('[data-slot="controls"]'),o=t.querySelector("ui-checkbox"),i=t.querySelector("ui-tooltip");o.addEventListener("checkedchange",e=>{i.open=e.detail.value===!0}),i.addEventListener("openchange",e=>{let{value:n,reason:c,event:l}=e.detail;if(l?.target instanceof Node&&d.contains(l.target)&&c!=="escape-key")return e.preventDefault();o.checked=n,u(t,`${n?"Opened":"Closed"} (${c})`)})}export{b as mount};
