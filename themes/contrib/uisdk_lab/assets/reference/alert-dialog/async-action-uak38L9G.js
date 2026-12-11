import"../chunks/alert-dialog-Dvl6ETbg.js";function e(e){e.innerHTML=`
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
  `;let t=0,n=e.querySelector(`ui-alert-dialog`),r=e.querySelector(`ui-alert-dialog-close[action]`),i=r.querySelector(`button`),a=e.querySelector(`p`);async function o(){if(await new Promise(e=>setTimeout(e,1200)),t++===0)throw Error(`Couldn't delete the project.`)}r.addEventListener(`action`,e=>{let{waitUntil:t}=e.detail;i.textContent=`Deleting…`,a.textContent=``;let n=o();t(n),n.then(()=>{i.textContent=`Delete`},e=>{i.textContent=`Try Again`,a.textContent=e.message})}),n.addEventListener(`openchange`,e=>{e.detail.value&&(i.textContent=`Delete`,a.textContent=``)})}export{e as mount};