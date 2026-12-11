import{a as i,k as t}from"../chunks/chunk-V4LHUZ3D.js";var u=[{label:"Fruits",items:[{value:"apple",label:"Apple"},{value:"banana",label:"Banana"},{value:"orange",label:"Orange"}]},{label:"Vegetables",items:[{value:"carrot",label:"Carrot"},{value:"broccoli",label:"Broccoli"},{value:"spinach",label:"Spinach"}]}];function r(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-listbox multiple default-value="banana" aria-label="Produce">
      ${u.map((a,o)=>`
            ${o>0?"<ui-listbox-separator></ui-listbox-separator>":""}
            <ui-listbox-group>
              <ui-listbox-group-label>${a.label}</ui-listbox-group-label>
              ${a.items.map(e=>`
                    <ui-listbox-item value="${e.value}">
                      ${e.label}
                      <ui-listbox-item-indicator>${i(t,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
                    </ui-listbox-item>`).join("")}
            </ui-listbox-group>`).join("")}
    </ui-listbox>
  `)}export{r as mount};
