import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{B as r,a as s}from"../chunks/chunk-V4LHUZ3D.js";var l=[{name:"Roadmap.pdf",size:"2.4 MB"},{name:"Budget.xlsx",size:"860 KB"},{name:"Team photo.jpg",size:"5.1 MB"}],c=0;function f(t){let o=`file-actions-${++c}`;t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button>Open ${l[0].name} Actions</button>
      </div>
      <ul data-slot="list"></ul>
      <ui-menu id="${o}">
        <ui-menu-content align="end">
          <ui-menu-group>
            <ui-menu-group-label></ui-menu-group-label>
            <ui-menu-item value="open">Open</ui-menu-item>
            <ui-menu-item value="rename">Rename</ui-menu-item>
            <ui-menu-item value="duplicate">Duplicate</ui-menu-item>
          </ui-menu-group>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-item value="delete">Delete</ui-menu-item>
        </ui-menu-content>
      </ui-menu>
    </div>
  `);let i=t.querySelector("ui-menu"),d=t.querySelector("ui-menu-group-label");for(let e of l){let n=document.createElement("li");n.dataset.slot="row",n.innerHTML=`${e.name}<span data-slot="hint">${e.size}</span>`;let a=Object.assign(document.createElement("ui-menu-trigger"),{payload:e});a.setAttribute("for",o),a.innerHTML=`
      <button data-variant="ghost" data-size="sm" aria-label="Actions for ${e.name}">
        ${s(r,{"aria-hidden":"true"}).outerHTML}
      </button>
    `,n.append(a),t.querySelector("ul").append(n)}i.addEventListener("payloadchange",e=>{let n=e.detail.value;d.textContent=n?.name??""}),i.addEventListener("action",e=>{let{value:n}=e.detail;u(t,`${n} ${i.api.getPayload()?.name}`)});let m=t.querySelector('[data-slot="controls"] button');m.addEventListener("click",async()=>{let e=await i.api.open({payload:l[0],anchor:m});u(t,`Closed with ${e.reason}`)})}export{f as mount};
