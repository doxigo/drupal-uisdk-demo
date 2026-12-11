import{a}from"../chunks/chunk-M6JXTHZX.js";import{N as n,O as o,a as i,la as u,ma as g,na as r}from"../chunks/chunk-V4LHUZ3D.js";var p=[{value:"left",label:"Align left",icon:r},{value:"center",label:"Align center",icon:u},{value:"right",label:"Align right",icon:g}],s=[{value:"bulleted",label:"Bulleted list",icon:o},{value:"numbered",label:"Numbered list",icon:n}],b=e=>e.map(l=>`
        <ui-toggle value="${l.value}">
          <button aria-label="${l.label}">
            <ui-toggle-icon>${i(l.icon,{"aria-hidden":"true"}).outerHTML}</ui-toggle-icon>
          </button>
        </ui-toggle>
      `).join("");function h(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-toolbar aria-label="Paragraph">
      <ui-toggle-group default-value="left" deselectable="false" aria-label="Alignment">
        ${b(p)}
      </ui-toggle-group>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toggle-group aria-label="List">
        ${b(s)}
      </ui-toggle-group>
    </ui-toolbar>
  `);let[l,c]=e.querySelectorAll("ui-toggle-group");l.addEventListener("valuechange",t=>a(e,`Align ${t.detail.value[0]}`)),c.addEventListener("valuechange",t=>{let[d]=t.detail.value;a(e,s.find(v=>v.value===d)?.label??"No list")})}export{h as mount};
