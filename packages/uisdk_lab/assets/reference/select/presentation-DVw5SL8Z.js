import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`backlog`,label:`Backlog`},{value:`todo`,label:`Todo`},{value:`in-progress`,label:`In Progress`},{value:`in-review`,label:`In Review`},{value:`done`,label:`Done`}];function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Status</ui-field-label>
      <ui-select default-value="todo" presentation="sheet">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${r.map(n=>`
                <ui-select-item value="${n.value}">
                  ${n.label}
                  <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join(``)}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `}export{i as mount};