import{G as o,H as p,I as r,a as n,n as i}from"./chunks/chunk-V4LHUZ3D.js";var s=[{value:"app",label:"app",children:[{value:"app/layout.tsx",label:"layout.tsx"},{value:"app/page.tsx",label:"page.tsx"},{value:"app/settings",label:"settings",children:[{value:"app/settings/page.tsx",label:"page.tsx"}]}]},{value:"components",label:"components",children:[{value:"components/button.tsx",label:"button.tsx"},{value:"components/card.tsx",label:"card.tsx"}]},{value:"components.json",label:"components.json"},{value:"package.json",label:"package.json"},{value:"README.md",label:"README.md"}],l=e=>n(e,{"aria-hidden":"true"}).outerHTML;function u(e){let a="";for(let t of e)a+=`
      <ui-tree-item value="${t.value}">
        <ui-tree-item-label>
          ${t.children?`<ui-tree-item-indicator>${l(i)}</ui-tree-item-indicator>
                ${l(r)}
                ${l(p)}`:l(o)}
          <span>${t.label}</span>
        </ui-tree-item-label>
        ${t.children?`<ui-tree-group>${u(t.children)}</ui-tree-group>`:""}
      </ui-tree-item>`;return a}function c(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-tree aria-label="Files" default-expanded="app" default-value="app/page.tsx">
      ${u(s)}
    </ui-tree>
  `)}export{c as mount};
