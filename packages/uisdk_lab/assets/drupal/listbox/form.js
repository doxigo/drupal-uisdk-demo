import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{a as l,k as a}from"../chunks/chunk-V4LHUZ3D.js";var r=[{value:"basil",label:"Basil"},{value:"cheese",label:"Extra cheese"},{value:"mushroom",label:"Mushroom"},{value:"olive",label:"Olive"},{value:"onion",label:"Onion"},{value:"pepper",label:"Pepper"}];function s(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <ui-listbox multiple name="toppings" form="pizza-order" required default-value="cheese" aria-label="Toppings">
        ${r.map(t=>`
              <ui-listbox-item value="${t.value}">
                ${t.label}
                <ui-listbox-item-indicator>${l(a,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join("")}
      </ui-listbox>
      <form id="pizza-order" data-slot="row">
        <button type="reset">Reset</button>
        <button data-variant="solid">Order</button>
      </form>
    </div>
  `);let i=e.querySelector("form");i.addEventListener("submit",t=>{t.preventDefault(),o(e,`Ordered ${new FormData(i).getAll("toppings").join(", ")}`)})}export{s as mount};
