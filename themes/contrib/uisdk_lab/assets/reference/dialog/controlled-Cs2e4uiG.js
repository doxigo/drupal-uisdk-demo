import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import"../chunks/dialog-B3Beeval.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{label:`Product updates`,checked:!0},{label:`Security alerts`,checked:!0},{label:`Weekly digest`,checked:!1}],i=e(t,{"aria-hidden":`true`}).outerHTML;function a(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${i}</ui-checkbox-indicator>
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
            <ui-dialog-close>
              <button data-variant="solid">Done</button>
            </ui-dialog-close>
          </div>
        </ui-dialog-content>
      </ui-dialog>
    </div>
  `;let t=e.querySelector(`ui-checkbox`),a=e.querySelector(`ui-dialog`);t.addEventListener(`checkedchange`,e=>{a.open=e.detail.value===!0}),a.addEventListener(`openchange`,r=>{let{value:i,reason:a}=r.detail;t.checked=i,n(e,`${i?`Opened`:`Closed`} (${a})`)}),a.addEventListener(`openchangecomplete`,t=>{n(e,t.detail.value?`Finished opening`:`Finished closing`)})}export{a as mount};