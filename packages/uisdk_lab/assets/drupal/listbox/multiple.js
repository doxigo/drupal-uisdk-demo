import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as a}from"../chunks/chunk-V4LHUZ3D.js";var t=[{value:"basil",label:"Basil"},{value:"cheese",label:"Extra cheese"},{value:"mushroom",label:"Mushroom"},{value:"olive",label:"Olive"},{value:"onion",label:"Onion"},{value:"pepper",label:"Pepper"}];function s(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-listbox multiple default-value="cheese,onion" aria-label="Toppings">
      ${t.map(e=>`
            <ui-listbox-item value="${e.value}">
              ${e.label}
              <ui-listbox-item-indicator>${i(a,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `),l.querySelector("ui-listbox").addEventListener("valuechange",e=>{o(l,`${e.detail.value.join(", ")||"Nothing"} (${e.detail.reason})`)})}export{s as mount};
