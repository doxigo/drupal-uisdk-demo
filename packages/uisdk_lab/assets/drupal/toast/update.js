import{f as u}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{a as d}from"../chunks/chunk-M6JXTHZX.js";import"../chunks/chunk-EY4UNVZD.js";import{P as l,a,q as s}from"../chunks/chunk-V4LHUZ3D.js";function h(e){let t=u(),o;function c(){clearInterval(o);let v=t.loading("Uploading report.pdf\u2026 0%",{id:"upload"}),i=0;o=setInterval(()=>{i+=20;let n=i>=100,r=t.update(v,n?{title:"Report uploaded",type:"success"}:{title:`Uploading report.pdf\u2026 ${i}%`});r||d(e,"Upload canceled"),(n||!r)&&clearInterval(o)},700)}e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="row">
      <button>Upload Report</button>
      <button>Cancel Upload</button>
      <button>Dismiss All</button>
    </div>
    <ui-toast-region>
      <template>
        <ui-toast>
          ${a(s,{"data-show":"success","aria-hidden":"true"}).outerHTML}
          ${a(l,{"data-show":"loading","aria-hidden":"true"}).outerHTML}
          <ui-toast-title></ui-toast-title>
        </ui-toast>
      </template>
    </ui-toast-region>
  `),e.querySelector("ui-toast-region").toaster=t;let[p,m,f]=e.querySelectorAll("button");return p.addEventListener("click",c),m.addEventListener("click",()=>t.dismiss("upload")),f.addEventListener("click",()=>t.dismiss()),()=>{clearInterval(o),t.dismiss()}}export{h as mount};
