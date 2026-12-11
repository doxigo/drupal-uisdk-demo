import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[{label:`Fruits`,items:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`orange`,label:`Orange`}]},{label:`Vegetables`,items:[{value:`carrot`,label:`Carrot`},{value:`broccoli`,label:`Broccoli`},{value:`spinach`,label:`Spinach`}]}];function r(r){r.innerHTML=`
    <ui-listbox multiple default-value="banana" aria-label="Produce">
      ${n.map((n,r)=>`
            ${r>0?`<ui-listbox-separator></ui-listbox-separator>`:``}
            <ui-listbox-group>
              <ui-listbox-group-label>${n.label}</ui-listbox-group-label>
              ${n.items.map(n=>`
                    <ui-listbox-item value="${n.value}">
                      ${n.label}
                      <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
                    </ui-listbox-item>`).join(``)}
            </ui-listbox-group>`).join(``)}
    </ui-listbox>
  `}export{r as mount};