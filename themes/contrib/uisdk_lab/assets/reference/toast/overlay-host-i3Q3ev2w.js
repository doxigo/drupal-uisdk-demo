import{t as e}from"../chunks/toast-o-oI4DEt.js";import{t}from"../chunks/overlays-C4sdujtU.js";import{i as n}from"../chunks/dialog-B2RJbuFd.js";import"../chunks/overlays-BYXD3B8P.js";import{t as r}from"../chunks/createElement-2t5uZz0W.js";import{t as i}from"../chunks/circle-check-U4T8yScl.js";import"../chunks/alert-dialog-Dvl6ETbg.js";var a=[`Acme`,`Globex`,`Initech`];function o(o){let s=t(),c=e({overlays:s}),l=n({overlays:s}),u=a;o.innerHTML=`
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
            <ui-alert-dialog-description></ui-alert-dialog-description>
          </div>
          <div data-slot="row">
            <ui-alert-dialog-close><button></button></ui-alert-dialog-close>
            <ui-alert-dialog-close value="confirm"><button data-variant="solid"></button></ui-alert-dialog-close>
          </div>
        </ui-alert-dialog-content>
      </ui-alert-dialog>
    </div>
  `;let d=o.querySelector(`button`),f=o.querySelector(`ul`);function p(){f.innerHTML=u.length?u.map(e=>`<li data-slot="row">${e}<button type="button" data-size="sm" aria-label="Delete ${e}">Delete</button></li>`).join(``):`<li data-slot="row">All projects deleted.</li>`,f.querySelectorAll(`button`).forEach((e,t)=>{let n=u[t];e.addEventListener(`click`,()=>m(n,t))})}async function m(e,t){await l({title:`Delete ${e}?`,description:`The project and its files will be deleted for everyone on your team.`,confirmLabel:`Delete`,cancelLabel:`Cancel`})&&(u=u.filter(t=>t!==e),p(),(f.querySelectorAll(`button`)[Math.min(t,u.length-1)]??d).focus(),c.success(`${e} deleted`,{priority:`assertive`}))}d.addEventListener(`click`,()=>{u=a,p()}),p();let h=o.querySelector(`ui-alert-dialog`),[g,_]=h.querySelectorAll(`button`);h.controller=l.controller,h.addEventListener(`payloadchange`,e=>{let t=e.detail.value;h.querySelector(`ui-alert-dialog-title`).textContent=t?.title??``,h.querySelector(`ui-alert-dialog-description`).textContent=t?.description??``,g.textContent=t?.cancelLabel??``,_.textContent=t?.confirmLabel??``});let v=document.createElement(`template`);return v.innerHTML=`
    <ui-toast>
      ${r(i,{"data-show":`success`,"aria-hidden":`true`}).outerHTML}
      <ui-toast-title></ui-toast-title>
    </ui-toast>
  `,h.before(Object.assign(document.createElement(`ui-overlay-host`),{overlays:s,toast:{template:v}})),()=>{c.dismiss()}}export{o as mount};