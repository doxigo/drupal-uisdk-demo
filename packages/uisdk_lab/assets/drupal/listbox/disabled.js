import{a as i,k as a}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"basil",label:"Basil"},{value:"cheese",label:"Extra cheese"},{value:"mushroom",label:"Mushroom"},{value:"olive",label:"Olive"},{value:"onion",label:"Onion"},{value:"pepper",label:"Pepper"}];function b(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Disable the List</button>
      </div>
      <ui-listbox multiple default-value="basil" aria-label="Toppings">
        ${s.map(e=>`
              <ui-listbox-item value="${e.value}"${e.value==="olive"?" disabled":""}>
                ${e.label}
                <ui-listbox-item-indicator>${i(a,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join("")}
      </ui-listbox>
    </div>
  `);let o=t.querySelector("ui-listbox"),l=t.querySelector("button");l.addEventListener("click",()=>{let e=o.toggleAttribute("disabled");l.textContent=e?"Enable the List":"Disable the List"})}export{b as mount};
