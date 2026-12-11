import"../chunks/dialog-B3Beeval.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{id:`INV-001`,customer:`Acme`,amount:`$250.00`,status:`Paid`},{id:`INV-002`,customer:`Globex`,amount:`$150.00`,status:`Due`},{id:`INV-003`,customer:`Initech`,amount:`$350.00`,status:`Due`}];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Open from Code</button>
      </div>
      <ul data-slot="list"></ul>
      <ui-dialog id="invoice-reminder">
        <ui-dialog-backdrop hidden></ui-dialog-backdrop>
        <ui-dialog-content hidden>
          <div data-slot="stack">
            <ui-dialog-title></ui-dialog-title>
            <ui-dialog-description></ui-dialog-description>
          </div>
          <div data-slot="row">
            <ui-dialog-close>
              <button>Cancel</button>
            </ui-dialog-close>
            <ui-dialog-close value="send">
              <button data-variant="solid">Send reminder</button>
            </ui-dialog-close>
          </div>
        </ui-dialog-content>
      </ui-dialog>
    </div>
  `;let r=n.querySelector(`ul`),i=n.querySelector(`ui-dialog`);for(let e of t){let t=document.createElement(`li`);t.dataset.slot=`row`,t.innerHTML=`${e.customer}<span data-slot="hint">${e.amount} · ${e.status}</span>`;let n=Object.assign(document.createElement(`ui-dialog-trigger`),{payload:e});n.setAttribute(`for`,`invoice-reminder`),e.status===`Paid`&&n.setAttribute(`disabled`,``),n.innerHTML=`<button aria-label="Remind ${e.customer}">Remind</button>`,t.append(n),r.append(t)}i.addEventListener(`payloadchange`,e=>{let t=e.detail.value;n.querySelector(`ui-dialog-title`).textContent=`Remind ${t?.customer}`,n.querySelector(`ui-dialog-description`).textContent=`${t?.id} for ${t?.amount} is due. We'll email the billing contact.`}),i.addEventListener(`openchange`,t=>{!t.detail.value&&t.detail.returnValue===`send`&&e(n,`Reminder sent`)}),n.querySelector(`[data-slot=controls] button`).addEventListener(`click`,async()=>{let{reason:r,returnValue:a}=await i.api.open({payload:t[2]});e(n,a===`send`?`Reminder sent from code`:`Closed (${r})`)})}export{n as mount};