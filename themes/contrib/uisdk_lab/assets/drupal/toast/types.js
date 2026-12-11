import{f as d}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import"../chunks/chunk-EY4UNVZD.js";import{K as a,P as i,X as r,a as o,pa as s,q as n}from"../chunks/chunk-V4LHUZ3D.js";var b=()=>new Promise(e=>setTimeout(e,2e3));function f(e){let t=d();e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="row">
      <button>Default</button>
      <button>Success</button>
      <button>Info</button>
      <button>Warning</button>
      <button>Error</button>
      <button>Loading</button>
    </div>
    <ui-toast-region>
      <template>
        <ui-toast>
          ${o(n,{"data-show":"success","aria-hidden":"true"}).outerHTML}
          ${o(a,{"data-show":"info","aria-hidden":"true"}).outerHTML}
          ${o(s,{"data-show":"warning","aria-hidden":"true"}).outerHTML}
          ${o(r,{"data-show":"error","aria-hidden":"true"}).outerHTML}
          ${o(i,{"data-show":"loading","aria-hidden":"true"}).outerHTML}
          <ui-toast-title></ui-toast-title>
        </ui-toast>
      </template>
    </ui-toast-region>
  `),e.querySelector("ui-toast-region").toaster=t;let[u,l,c,g,h,L]=e.querySelectorAll("button");return u.addEventListener("click",()=>t("Event created")),l.addEventListener("click",()=>t.success("Changes saved")),c.addEventListener("click",()=>t.info("A new version is available")),g.addEventListener("click",()=>t.warning("Storage is almost full")),h.addEventListener("click",()=>t.error("Couldn't save changes")),L.addEventListener("click",()=>t.promise(b,{loading:"Uploading photos\u2026",success:"Photos uploaded",error:"Upload failed"})),()=>{t.dismiss()}}export{f as mount};
