import{a}from"../chunks/chunk-M6JXTHZX.js";import{a as l,k as c}from"../chunks/chunk-V4LHUZ3D.js";var s=[{label:"Product updates",checked:!0},{label:"Security alerts",checked:!0},{label:"Weekly digest",checked:!1}],n=l(c,{"aria-hidden":"true"}).outerHTML;function h(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${n}</ui-checkbox-indicator>
          </ui-checkbox>
          Open
        </label>
      </div>
      <ui-dialog>
        <ui-dialog-trigger>
          <button>Notification Settings</button>
        </ui-dialog-trigger>
        <ui-dialog-backdrop hidden></ui-dialog-backdrop>
        <ui-dialog-content hidden>
          <div data-slot="stack">
            <ui-dialog-title>Notification settings</ui-dialog-title>
            <ui-dialog-description>Choose what we email you about.</ui-dialog-description>
          </div>
          <div data-slot="stack">
            ${s.map(e=>`
                  <label data-slot="label">
                    <ui-checkbox${e.checked?" default-checked":""}>
                      <ui-checkbox-indicator>${n}</ui-checkbox-indicator>
                    </ui-checkbox>
                    ${e.label}
                  </label>
                `).join("")}
          </div>
          <div data-slot="row">
            <ui-dialog-close>
              <button data-variant="solid">Done</button>
            </ui-dialog-close>
          </div>
        </ui-dialog-content>
      </ui-dialog>
    </div>
  `);let o=i.querySelector("ui-checkbox"),t=i.querySelector("ui-dialog");o.addEventListener("checkedchange",e=>{t.open=e.detail.value===!0}),t.addEventListener("openchange",e=>{let{value:d,reason:u}=e.detail;o.checked=d,a(i,`${d?"Opened":"Closed"} (${u})`)}),t.addEventListener("openchangecomplete",e=>{a(i,e.detail.value?"Finished opening":"Finished closing")})}export{h as mount};
