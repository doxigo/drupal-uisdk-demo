import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`ar`,label:`Argentina`,code:`+54`},{value:`au`,label:`Australia`,code:`+61`},{value:`at`,label:`Austria`,code:`+43`},{value:`be`,label:`Belgium`,code:`+32`},{value:`br`,label:`Brazil`,code:`+55`},{value:`ca`,label:`Canada`,code:`+1`},{value:`dk`,label:`Denmark`,code:`+45`},{value:`fr`,label:`France`,code:`+33`},{value:`de`,label:`Germany`,code:`+49`},{value:`gr`,label:`Greece`,code:`+30`},{value:`ie`,label:`Ireland`,code:`+353`},{value:`jp`,label:`Japan`,code:`+81`},{value:`es`,label:`Spain`,code:`+34`},{value:`se`,label:`Sweden`,code:`+46`},{value:`ch`,label:`Switzerland`,code:`+41`}];function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Country</ui-field-label>
      <ui-select default-value="fr">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${r.map(n=>`
                <ui-select-item value="${n.value}" label="${n.label}">
                  ${n.label}
                  <span data-slot="hint">${n.code}</span>
                  <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join(``)}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `}export{i as mount};