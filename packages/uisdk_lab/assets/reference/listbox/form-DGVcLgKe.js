import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:`basil`,label:`Basil`},{value:`cheese`,label:`Extra cheese`},{value:`mushroom`,label:`Mushroom`},{value:`olive`,label:`Olive`},{value:`onion`,label:`Onion`},{value:`pepper`,label:`Pepper`}];function i(i){i.innerHTML=`
    <div data-slot="stack">
      <ui-listbox multiple name="toppings" form="pizza-order" required default-value="cheese" aria-label="Toppings">
        ${r.map(n=>`
              <ui-listbox-item value="${n.value}">
                ${n.label}
                <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join(``)}
      </ui-listbox>
      <form id="pizza-order" data-slot="row">
        <button type="reset">Reset</button>
        <button data-variant="solid">Order</button>
      </form>
    </div>
  `;let a=i.querySelector(`form`);a.addEventListener(`submit`,e=>{e.preventDefault(),n(i,`Ordered ${new FormData(a).getAll(`toppings`).join(`, `)}`)})}export{i as mount};