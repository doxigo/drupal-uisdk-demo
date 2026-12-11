function c(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <ui-alert-dialog pending-announcement="Deleting project">
        <ui-alert-dialog-trigger>
          <button>Delete Project</button>
        </ui-alert-dialog-trigger>
        <ui-alert-dialog-backdrop hidden></ui-alert-dialog-backdrop>
        <ui-alert-dialog-content hidden>
          <div data-slot="stack">
            <ui-alert-dialog-title>Delete project?</ui-alert-dialog-title>
            <ui-alert-dialog-description>
              This permanently deletes the project, its files and its deployment history for everyone on your team.
            </ui-alert-dialog-description>
          </div>
          <div data-slot="stack">
            <p data-slot="hint" role="alert"></p>
            <div data-slot="row">
              <ui-alert-dialog-close>
                <button>Cancel</button>
              </ui-alert-dialog-close>
              <ui-alert-dialog-close action value="confirm">
                <button data-variant="solid">Delete</button>
              </ui-alert-dialog-close>
            </div>
          </div>
        </ui-alert-dialog-content>
      </ui-alert-dialog>
    </div>
  `);let l=0,r=t.querySelector("ui-alert-dialog"),n=t.querySelector("ui-alert-dialog-close[action]"),i=n.querySelector("button"),o=t.querySelector("p");async function d(){if(await new Promise(e=>setTimeout(e,1200)),l++===0)throw new Error("Couldn't delete the project.")}n.addEventListener("action",e=>{let{waitUntil:s}=e.detail;i.textContent="Deleting\u2026",o.textContent="";let a=d();s(a),a.then(()=>{i.textContent="Delete"},u=>{i.textContent="Try Again",o.textContent=u.message})}),r.addEventListener("openchange",e=>{e.detail.value&&(i.textContent="Delete",o.textContent="")})}export{c as mount};
