import{a as l,b as c}from"./chunks/chunk-OYSTRGBW.js";import"./chunks/chunk-NGQIJO2I.js";import"./chunks/chunk-YW4RJHHL.js";import"./chunks/chunk-G2AT4F22.js";import"./chunks/chunk-XWGM4AEE.js";import"./chunks/chunk-JYXGYRZU.js";import"./chunks/chunk-PP22WTEI.js";import"./chunks/chunk-VWVEH3JG.js";import"./chunks/chunk-KITQN7FH.js";import"./chunks/chunk-XQ5OPAMS.js";import"./chunks/chunk-HCBECTZ3.js";import"./chunks/chunk-AWMS2VAZ.js";import{a as u}from"./chunks/chunk-M6JXTHZX.js";var s=c({values:["list","grid"],defaultValue:"list",attribute:"data-view",storage:l("ui-sdk-preferences-view")}),p=[{name:"Q3 roadmap.pdf",detail:"2.4 MB"},{name:"Launch checklist.md",detail:"12 KB"},{name:"Offsite photos",detail:"24 items"},{name:"Brand assets.zip",detail:"18 MB"}];function v(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-preferences>
      <div data-slot="stack">
        <div data-slot="controls" role="group" aria-label="View">
          <ui-button><button type="button" data-value="list">List</button></ui-button>
          <ui-button><button type="button" data-value="grid">Grid</button></ui-button>
        </div>
        <ul data-slot="files" aria-label="Files">
          ${p.map(e=>`<li><span>${e.name}</span><span data-slot="hint">${e.detail}</span></li>`).join("")}
        </ul>
      </div>
    </ui-preferences>
  `);let i=t.querySelector("ui-preferences"),n=[...t.querySelectorAll("[data-value]")];i.preferences=[s];let o=()=>{let{value:e}=s.get();for(let a of n)a.setAttribute("aria-pressed",String(a.dataset.value===e))},r=e=>{let a=e.currentTarget.dataset.value;s.set(a,{reason:"press",event:e}),u(t,`Saved the ${a} view`)},d=s.subscribe(o);o();for(let e of n)e.addEventListener("click",r);return()=>{d();for(let e of n)e.removeEventListener("click",r);i.preferences=[]}}export{v as mount};
