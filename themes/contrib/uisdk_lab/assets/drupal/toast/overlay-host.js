import{e as f,f as v}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{b as p}from"../chunks/chunk-EY4UNVZD.js";import{a as b,q as g}from"../chunks/chunk-V4LHUZ3D.js";var y=["Acme","Globex","Initech"];function j(i){let a=f(),c=v({overlays:a}),s=p({overlays:a}),l=y;i.hasChildNodes()||(i.innerHTML=`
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
  `);let d=i.querySelector("button"),r=i.querySelector("ul");function n(){r.innerHTML=l.length?l.map(t=>`<li data-slot="row">${t}<button type="button" data-size="sm" aria-label="Delete ${t}">Delete</button></li>`).join(""):'<li data-slot="row">All projects deleted.</li>',r.querySelectorAll("button").forEach((t,e)=>{let m=l[e];t.addEventListener("click",()=>h(m,e))})}async function h(t,e){await s({title:`Delete ${t}?`,description:"The project and its files will be deleted for everyone on your team.",confirmLabel:"Delete",cancelLabel:"Cancel"})&&(l=l.filter(E=>E!==t),n(),(r.querySelectorAll("button")[Math.min(e,l.length-1)]??d).focus(),c.success(`${t} deleted`,{priority:"assertive"}))}d.addEventListener("click",()=>{l=y,n()}),n();let o=i.querySelector("ui-alert-dialog"),[L,C]=o.querySelectorAll("button");o.controller=s.controller,o.addEventListener("payloadchange",t=>{let e=t.detail.value;o.querySelector("ui-alert-dialog-title").textContent=e?.title??"",o.querySelector("ui-alert-dialog-description").textContent=e?.description??"",L.textContent=e?.cancelLabel??"",C.textContent=e?.confirmLabel??""});let u=document.createElement("template");return u.innerHTML=`
    <ui-toast>
      ${b(g,{"data-show":"success","aria-hidden":"true"}).outerHTML}
      <ui-toast-title></ui-toast-title>
    </ui-toast>
  `,o.before(Object.assign(document.createElement("ui-overlay-host"),{overlays:a,toast:{template:u}})),()=>{c.dismiss()}}export{j as mount};
