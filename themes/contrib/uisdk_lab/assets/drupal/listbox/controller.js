import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{a,k as i}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"basil",label:"Basil"},{value:"cheese",label:"Extra cheese"},{value:"mushroom",label:"Mushroom"},{value:"olive",label:"Olive"},{value:"onion",label:"Onion"},{value:"pepper",label:"Pepper"}];function r(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-run="selectAll">Select All</button>
        <button type="button" data-run="clear">Clear</button>
        <button type="button" data-run="focus">Focus</button>
      </div>
      <ui-listbox multiple aria-label="Toppings">
        ${u.map(e=>`
              <ui-listbox-item value="${e.value}">
                ${e.label}
                <ui-listbox-item-indicator>${a(i,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join("")}
      </ui-listbox>
    </div>
  `);let l=t.querySelector("ui-listbox");for(let e of t.querySelectorAll("[data-run]"))e.addEventListener("click",()=>l.api[e.dataset.run]());l.addEventListener("valuechange",e=>{o(t,`${e.detail.value.length} selected (${e.detail.reason})`)})}export{r as mount};
