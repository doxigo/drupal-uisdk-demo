import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/minus-CVcr7ea5.js";var i=[{value:`us-east`,label:`US East`},{value:`us-west`,label:`US West`},{value:`europe`,label:`Europe`},{value:`asia-pacific`,label:`Asia Pacific`},{value:`south-america`,label:`South America`}];function a(a){a.innerHTML=`
    <ui-field>
      <ui-field-label>Regions</ui-field-label>
      <ui-select multiple default-value="us-east, europe, asia-pacific" placeholder="Select regions">
        <ui-select-trigger>
          <button>
            <ui-select-value max-labels="2"></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-select-all>
            Select all
            ${e(t,{"aria-hidden":`true`}).outerHTML}
            ${e(r,{"aria-hidden":`true`}).outerHTML}
          </ui-select-select-all>
          <ui-select-separator></ui-select-separator>
          ${i.map(n=>`
                <ui-select-item value="${n.value}">
                  ${n.label}
                  <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join(``)}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `,a.querySelector(`ui-select-value`).getMoreLabel=e=>`${e} more`}export{a as mount};