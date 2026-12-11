import{i as e}from"../chunks/dialog-B2RJbuFd.js";import{log as t}from"../shared/log-DJU3a264.js";import"../chunks/alert-dialog-Dvl6ETbg.js";function n(n){n.innerHTML=`
    <div data-slot="stack">
      <button type="button">Review Two Projects</button>
      <ui-alert-dialog>
        <ui-alert-dialog-backdrop hidden></ui-alert-dialog-backdrop>
        <ui-alert-dialog-content hidden>
          <div data-slot="stack">
            <ui-alert-dialog-title></ui-alert-dialog-title>
            <ui-alert-dialog-description>
              Archived projects leave the active list. You can restore them later.
            </ui-alert-dialog-description>
          </div>
          <div data-slot="row">
            <ui-alert-dialog-close>
              <button>Cancel</button>
            </ui-alert-dialog-close>
            <ui-alert-dialog-close value="confirm">
              <button data-variant="solid">Archive</button>
            </ui-alert-dialog-close>
          </div>
        </ui-alert-dialog-content>
      </ui-alert-dialog>
    </div>
  `;let r=e(),i=n.querySelector(`ui-alert-dialog`),a=n.querySelector(`ui-alert-dialog-title`);i.controller=r.controller,i.addEventListener(`payloadchange`,e=>{a.textContent=`Archive ${e.detail.value?.name}?`}),n.querySelector(`button`).addEventListener(`click`,async()=>{let e=r({name:`Acme`}),i=r({name:`Globex`}),[a,o]=await Promise.all([e,i]);t(n,`Acme: ${a?`confirmed`:`canceled`}`),t(n,`Globex: ${o?`confirmed`:`canceled`}`)})}export{n as mount};