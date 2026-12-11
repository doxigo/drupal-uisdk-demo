import"../chunks/listbox-B_BUZTYI.js";var e=[{value:`xs`,label:`XS`},{value:`s`,label:`S`},{value:`m`,label:`M`},{value:`l`,label:`L`},{value:`xl`,label:`XL`,disabled:!0}];function t(t){t.innerHTML=`
    <ui-listbox orientation="horizontal" loop="false" default-value="m" aria-label="Size">
      ${e.map(e=>`
            <ui-listbox-item value="${e.value}"${e.disabled?` disabled`:``}>${e.label}</ui-listbox-item>`).join(``)}
    </ui-listbox>
  `}export{t as mount};