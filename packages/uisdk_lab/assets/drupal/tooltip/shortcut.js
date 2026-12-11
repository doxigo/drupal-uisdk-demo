import{d as i}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{a as o}from"../chunks/chunk-M6JXTHZX.js";import"../chunks/chunk-EY4UNVZD.js";import{a as u,ca as n}from"../chunks/chunk-V4LHUZ3D.js";function m(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="row">
      <ui-tooltip shortcut="mod+s">
        <ui-tooltip-trigger>
          <button aria-label="Save">${u(n,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-tooltip-trigger>
        <ui-tooltip-content>
          Save
          <ui-tooltip-shortcut></ui-tooltip-shortcut>
        </ui-tooltip-content>
      </ui-tooltip>
      <ui-tooltip shortcut="mod+shift+e">
        <ui-tooltip-trigger><button>Share</button></ui-tooltip-trigger>
        <ui-tooltip-content>
          Share with your team
          <ui-tooltip-shortcut></ui-tooltip-shortcut>
        </ui-tooltip-content>
      </ui-tooltip>
    </div>
  `);let e=()=>o(t,"Saved"),r=()=>o(t,"Shared"),[l,a]=t.querySelectorAll("button");l.addEventListener("click",e),a.addEventListener("click",r);let s=i("mod+s",e),c=i("mod+shift+e",r);return()=>{s(),c()}}export{m as mount};
