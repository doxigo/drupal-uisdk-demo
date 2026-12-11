import{a as i}from"../chunks/chunk-M6JXTHZX.js";import{a as l,n as r}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:"frontend",label:"Frontend",children:[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"svelte",label:"Svelte"}]},{value:"backend",label:"Backend",children:[{value:"node",label:"Node"},{value:"databases",label:"Databases",children:[{value:"postgres",label:"Postgres"},{value:"sqlite",label:"SQLite"}]}]}];function u(t){let a="";for(let e of t)a+=`
      <ui-tree-item value="${e.value}">
        <ui-tree-item-label>
          ${e.children?`<ui-tree-item-indicator>${l(r,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
          <ui-tree-item-checkbox></ui-tree-item-checkbox>
          ${e.label}
        </ui-tree-item-label>
        ${e.children?`<ui-tree-group>${u(e.children)}</ui-tree-group>`:""}
      </ui-tree-item>`;return a}function o(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-tree aria-label="Stack" checkable mode="none" check-strategy="trunk" default-checked="react,postgres" default-expanded="frontend,backend,databases">
      ${u(n)}
    </ui-tree>
  `);let a=t.querySelector("ui-tree");a.items=n,a.addEventListener("checkedchange",e=>{i(t,`Checked ${e.detail.value.join(", ")||"nothing"}`)})}export{o as mount};
