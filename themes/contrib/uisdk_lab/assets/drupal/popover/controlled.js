import{a as c}from"../chunks/chunk-M6JXTHZX.js";import{a,k as l}from"../chunks/chunk-V4LHUZ3D.js";function b(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${a(l,{"aria-hidden":"true"}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Open
        </label>
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button>Set Status</button>
        </ui-popover-trigger>
        <ui-popover-content>
          <ui-popover-title>Set a status</ui-popover-title>
          <ui-popover-description>Your team sees it next to your name.</ui-popover-description>
          <ui-field>
            <ui-field-label>Status</ui-field-label>
            <ui-input>
              <input value="In a meeting" />
            </ui-input>
          </ui-field>
          <div data-slot="row">
            <ui-popover-close>
              <button>Cancel</button>
            </ui-popover-close>
            <ui-popover-close>
              <button data-variant="solid">Save</button>
            </ui-popover-close>
          </div>
        </ui-popover-content>
      </ui-popover>
    </div>
  `);let p=e.querySelector('[data-slot="controls"]'),o=e.querySelector("ui-checkbox"),i=e.querySelector("ui-popover");o.addEventListener("checkedchange",t=>{i.open=t.detail.value===!0}),i.addEventListener("openchange",t=>{let{value:n,reason:u,event:r}=t.detail;if(r?.target instanceof Node&&p.contains(r.target)&&u!=="escape-key")return t.preventDefault();o.checked=n,c(e,`${n?"Opened":"Closed"} (${u})`)})}export{b as mount};
