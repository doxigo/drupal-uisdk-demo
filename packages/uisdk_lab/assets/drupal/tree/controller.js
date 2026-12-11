import{a,n as i}from"../chunks/chunk-V4LHUZ3D.js";var r=[{value:"account",label:"Account",children:[{value:"profile",label:"Profile"},{value:"security",label:"Security",children:[{value:"password",label:"Password"},{value:"two-factor",label:"Two-factor authentication"}]}]},{value:"workspace",label:"Workspace",children:[{value:"members",label:"Members"},{value:"billing",label:"Billing"}]}];function o(l){let e="";for(let t of l)e+=`
      <ui-tree-item value="${t.value}">
        <ui-tree-item-label>
          ${t.children?`<ui-tree-item-indicator>${a(i,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
          ${t.label}
        </ui-tree-item-label>
        ${t.children?`<ui-tree-group>${o(t.children)}</ui-tree-group>`:""}
      </ui-tree-item>`;return e}function d(l){l.hasChildNodes()||(l.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Expand All</button>
        <button type="button">Collapse All</button>
        <button type="button">Find Two-Factor</button>
      </div>
      <ui-tree aria-label="Settings">
        ${o(r)}
      </ui-tree>
    </div>
  `);let e=l.querySelector("ui-tree"),[t,n,u]=l.querySelectorAll("button");e.items=r,t.addEventListener("click",()=>e.api.expandAll()),n.addEventListener("click",()=>e.api.collapseAll()),u.addEventListener("click",()=>{e.api.setValue("two-factor"),e.api.reveal("two-factor")})}export{d as mount};
