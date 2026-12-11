import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:`basil`,label:`Basil`},{value:`cheese`,label:`Extra cheese`},{value:`mushroom`,label:`Mushroom`},{value:`olive`,label:`Olive`},{value:`onion`,label:`Onion`},{value:`pepper`,label:`Pepper`}];function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-run="selectAll">Select All</button>
        <button type="button" data-run="clear">Clear</button>
        <button type="button" data-run="focus">Focus</button>
      </div>
      <ui-listbox multiple aria-label="Toppings">
        ${r.map(n=>`
              <ui-listbox-item value="${n.value}">
                ${n.label}
                <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join(``)}
      </ui-listbox>
    </div>
  `;let a=i.querySelector(`ui-listbox`);for(let e of i.querySelectorAll(`[data-run]`))e.addEventListener(`click`,()=>a.api[e.dataset.run]());a.addEventListener(`valuechange`,e=>{n(i,`${e.detail.value.length} selected (${e.detail.reason})`)})}export{i as mount};