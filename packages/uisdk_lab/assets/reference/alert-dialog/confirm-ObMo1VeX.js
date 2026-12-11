import{i as e}from"../chunks/dialog-B2RJbuFd.js";import"../chunks/alert-dialog-Dvl6ETbg.js";var t=[`Acme`,`Globex`,`Initech`];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Reset Projects</button>
      </div>
      <ul data-slot="list" aria-label="Projects"></ul>
      <ui-alert-dialog>
        <ui-alert-dialog-backdrop hidden></ui-alert-dialog-backdrop>
        <ui-alert-dialog-content hidden>
          <div data-slot="stack">
            <ui-alert-dialog-title></ui-alert-dialog-title>
            <ui-alert-dialog-description>
              The project and its files will be deleted for everyone on your team.
            </ui-alert-dialog-description>
          </div>
          <div data-slot="row">
            <ui-alert-dialog-close>
              <button>Cancel</button>
            </ui-alert-dialog-close>
            <ui-alert-dialog-close value="confirm">
              <button data-variant="solid">Delete</button>
            </ui-alert-dialog-close>
          </div>
        </ui-alert-dialog-content>
      </ui-alert-dialog>
    </div>
  `;let r=e(),i=n.querySelector(`ui-alert-dialog`),a=n.querySelector(`ui-alert-dialog-title`),o=n.querySelector(`ul`),s=n.querySelector(`button`);i.controller=r.controller,i.addEventListener(`payloadchange`,e=>{a.textContent=`Delete ${e.detail.value?.name}?`});function c(){o.innerHTML=t.map(e=>`<li data-slot="row">${e}<button type="button" data-size="sm" aria-label="Delete ${e}">Delete</button></li>`).join(``);for(let[e,n]of o.querySelectorAll(`li`).entries()){let i=t[e];n.querySelector(`button`).addEventListener(`click`,async()=>{await r({name:i})&&(((n.nextElementSibling??n.previousElementSibling)?.querySelector(`button`)??s).focus(),n.remove(),o.children.length||(o.innerHTML=`<li data-slot="row">All projects deleted.</li>`))})}}s.addEventListener(`click`,c),c()}export{n as mount};