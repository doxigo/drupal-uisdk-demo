import{a,n}from"../chunks/chunk-V4LHUZ3D.js";var l=[{value:"getting-started",label:"Getting started",children:[{value:"introduction",label:"Introduction",href:"#introduction"},{value:"installation",label:"Installation",href:"#installation"}]},{value:"components",label:"Components",children:[{value:"accordion",label:"Accordion",href:"#accordion"},{value:"dialog",label:"Dialog",href:"#dialog"},{value:"tree",label:"Tree",href:"#tree"}]},{value:"changelog",label:"Changelog",href:"#changelog"}],c=new Set(l.flatMap(e=>[e,...e.children??[]]).filter(e=>e.href).map(e=>e.value));function o(e){let r="";for(let t of e){let i=`
      ${t.children?`<ui-tree-item-indicator>${a(n,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
      ${t.label}`;r+=`
      <ui-tree-item value="${t.value}">
        ${t.href?`<ui-tree-item-label as-child><a href="${t.href}">${i}</a></ui-tree-item-label>`:`<ui-tree-item-label>${i}</ui-tree-item-label>`}
        ${t.children?`<ui-tree-group>${o(t.children)}</ui-tree-group>`:""}
      </ui-tree-item>`}return r}function h(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-tree aria-label="Docs" mode="none" current="tree">
      ${o(l)}
    </ui-tree>
  `);let r=e.querySelector("ui-tree");r.items=l,r.addEventListener("action",t=>{let{value:i,event:u}=t.detail;c.has(i)&&(u?.preventDefault(),r.setAttribute("current",i))})}export{h as mount};
