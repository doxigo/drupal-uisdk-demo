import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[{value:`basil`,label:`Basil`},{value:`cheese`,label:`Extra cheese`},{value:`mushroom`,label:`Mushroom`},{value:`olive`,label:`Olive`},{value:`onion`,label:`Onion`},{value:`pepper`,label:`Pepper`}];function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Disable the List</button>
      </div>
      <ui-listbox multiple default-value="basil" aria-label="Toppings">
        ${n.map(n=>`
              <ui-listbox-item value="${n.value}"${n.value===`olive`?` disabled`:``}>
                ${n.label}
                <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join(``)}
      </ui-listbox>
    </div>
  `;let i=r.querySelector(`ui-listbox`),a=r.querySelector(`button`);a.addEventListener(`click`,()=>{let e=i.toggleAttribute(`disabled`);a.textContent=e?`Enable the List`:`Disable the List`})}export{r as mount};