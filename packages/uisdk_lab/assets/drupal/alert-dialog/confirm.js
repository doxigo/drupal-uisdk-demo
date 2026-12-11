import{b as d}from"../chunks/chunk-EY4UNVZD.js";var c=["Acme","Globex","Initech"];function v(e){e.hasChildNodes()||(e.innerHTML=`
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
  `);let o=d(),a=e.querySelector("ui-alert-dialog"),s=e.querySelector("ui-alert-dialog-title"),l=e.querySelector("ul"),n=e.querySelector("button");a.controller=o.controller,a.addEventListener("payloadchange",t=>{s.textContent=`Delete ${t.detail.value?.name}?`});function r(){l.innerHTML=c.map(t=>`<li data-slot="row">${t}<button type="button" data-size="sm" aria-label="Delete ${t}">Delete</button></li>`).join("");for(let[t,i]of l.querySelectorAll("li").entries()){let u=c[t];i.querySelector("button").addEventListener("click",async()=>{if(!await o({name:u}))return;((i.nextElementSibling??i.previousElementSibling)?.querySelector("button")??n).focus(),i.remove(),l.children.length||(l.innerHTML='<li data-slot="row">All projects deleted.</li>')})}}n.addEventListener("click",r),r()}export{v as mount};
