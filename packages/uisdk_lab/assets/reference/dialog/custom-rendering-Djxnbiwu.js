import"../chunks/dialog-B3Beeval.js";function e(e){e.innerHTML=`
    <ui-dialog>
      <ui-dialog-trigger shortcut="mod+i">
        <button><span>View Details</span><ui-dialog-shortcut></ui-dialog-shortcut></button>
      </ui-dialog-trigger>
      <ui-dialog-backdrop hidden></ui-dialog-backdrop>
      <ui-dialog-content hidden>
        <div data-slot="stack">
          <ui-dialog-title as-child><h3>Details</h3></ui-dialog-title>
          <ui-dialog-description>Quarterly report, updated today.</ui-dialog-description>
        </div>
        <div data-slot="row">
          <ui-dialog-close>
            <button>Close</button>
          </ui-dialog-close>
          <ui-dialog-close>
            <a data-variant="solid" href="https://example.com/details">Open the Full Page</a>
          </ui-dialog-close>
        </div>
      </ui-dialog-content>
    </ui-dialog>
  `;let t=e.querySelector(`ui-dialog-trigger span`),n=e.querySelector(`ui-dialog-content`),r=e.querySelector(`ui-dialog-description`);e.querySelector(`ui-dialog`).addEventListener(`openchange`,e=>{t.textContent=e.detail.value?`Viewing`:`View Details`,r.textContent=n.hasAttribute(`data-nested`)?`Opened from another dialog.`:`Quarterly report, updated today.`})}export{e as mount};