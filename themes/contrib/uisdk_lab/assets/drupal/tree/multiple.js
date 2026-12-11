import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as i,n as r}from"../chunks/chunk-V4LHUZ3D.js";var o=[{value:"inbox",label:"Inbox",children:[{value:"updates",label:"Updates"},{value:"forums",label:"Forums"},{value:"promotions",label:"Promotions"}]},{value:"projects",label:"Projects",children:[{value:"website",label:"Website"},{value:"mobile",label:"Mobile app"}]},{value:"archive",label:"Archive"},{value:"trash",label:"Trash"}];function n(t){let l="";for(let e of t)l+=`
      <ui-tree-item value="${e.value}">
        <ui-tree-item-label>
          ${e.children?`<ui-tree-item-indicator>${i(r,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
          ${e.label}
        </ui-tree-item-label>
        ${e.children?`<ui-tree-group>${n(e.children)}</ui-tree-group>`:""}
      </ui-tree-item>`;return l}function d(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-tree aria-label="Folders" mode="multiple" default-value="updates,website" expand-on-press="false" default-expanded="inbox,projects">
      ${n(o)}
    </ui-tree>
  `);let l=t.querySelector("ui-tree");l.items=o,l.addEventListener("valuechange",e=>{let a=e.detail.value;u(t,`${a.length} selected: ${a.join(", ")}`)})}export{d as mount};
