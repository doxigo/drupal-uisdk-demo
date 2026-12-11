function d(i){i.hasChildNodes()||(i.innerHTML=`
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
  `);let t=i.querySelector("ui-dialog-trigger span"),e=i.querySelector("ui-dialog-content"),a=i.querySelector("ui-dialog-description");i.querySelector("ui-dialog").addEventListener("openchange",o=>{t.textContent=o.detail.value?"Viewing":"View Details",a.textContent=e.hasAttribute("data-nested")?"Opened from another dialog.":"Quarterly report, updated today."})}export{d as mount};
