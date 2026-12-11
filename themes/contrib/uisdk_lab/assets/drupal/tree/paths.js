import"../chunks/chunk-NUFRM6SI.js";import"../chunks/chunk-JYXGYRZU.js";import{a as l}from"../chunks/chunk-PP22WTEI.js";import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{P as o,a as i,n as s}from"../chunks/chunk-V4LHUZ3D.js";var a=["src/index.ts","src/lib/format.ts","src/lib/parse.ts","src/routes/home.tsx","src/routes/about.tsx","tests/","package.json","tsconfig.json"],h=l(a),p=new Set(a.filter(e=>!e.endsWith("/")));function c(e){let r="";for(let t of e)r+=`
      <ui-tree-item value="${t.value}">
        <ui-tree-item-label>
          ${t.children?`<ui-tree-item-indicator>${i(s,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
          <span>${t.label}</span>
          ${i(o,{"aria-hidden":"true","data-show":"pending"}).outerHTML}
        </ui-tree-item-label>
        ${t.children?`<ui-tree-group>${c(t.children)}</ui-tree-group>`:""}
      </ui-tree-item>`;return r}function g(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-tree aria-label="Project" default-expanded="src" default-value="src/index.ts" activation="automatic">
      ${c(h)}
    </ui-tree>
  `);let r=e.querySelector("ui-tree");r.paths=a,r.addEventListener("action",t=>{let{value:n,waitUntil:m}=t.detail;p.has(n)&&m(new Promise(d=>setTimeout(d,600)).then(()=>u(e,`Opened ${n}`)))})}export{g as mount};
