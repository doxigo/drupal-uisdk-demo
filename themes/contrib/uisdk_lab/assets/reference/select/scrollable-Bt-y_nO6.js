import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/chevron-up-CVz71cZz.js";var i=[{label:`North America`,items:[{value:`est`,label:`Eastern Standard Time`},{value:`cst`,label:`Central Standard Time`},{value:`mst`,label:`Mountain Standard Time`},{value:`pst`,label:`Pacific Standard Time`},{value:`akst`,label:`Alaska Standard Time`},{value:`hst`,label:`Hawaii Standard Time`}]},{label:`Europe & Africa`,items:[{value:`gmt`,label:`Greenwich Mean Time`},{value:`cet`,label:`Central European Time`},{value:`eet`,label:`Eastern European Time`},{value:`west`,label:`Western European Summer Time`},{value:`cat`,label:`Central Africa Time`},{value:`eat`,label:`East Africa Time`}]},{label:`Asia`,items:[{value:`msk`,label:`Moscow Time`},{value:`ist`,label:`India Standard Time`},{value:`cst-china`,label:`China Standard Time`},{value:`jst`,label:`Japan Standard Time`},{value:`kst`,label:`Korea Standard Time`},{value:`ist-indonesia`,label:`Indonesia Central Standard Time`}]},{label:`Australia & Pacific`,items:[{value:`awst`,label:`Australian Western Standard Time`},{value:`acst`,label:`Australian Central Standard Time`},{value:`aest`,label:`Australian Eastern Standard Time`},{value:`nzst`,label:`New Zealand Standard Time`},{value:`fjt`,label:`Fiji Time`}]}];function a(a){a.innerHTML=`
    <ui-field>
      <ui-field-label>Time zone</ui-field-label>
      <ui-select placeholder="Select a time zone">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-scroll-up-arrow>${e(r,{"aria-hidden":`true`}).outerHTML}</ui-select-scroll-up-arrow>
          <ui-select-list>
            ${i.map(n=>`
                  <ui-select-group>
                    <ui-select-group-label>${n.label}</ui-select-group-label>
                    ${n.items.map(n=>`
                          <ui-select-item value="${n.value}">
                            ${n.label}
                            <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                          </ui-select-item>
                        `).join(``)}
                  </ui-select-group>
                `).join(``)}
          </ui-select-list>
          <ui-select-scroll-down-arrow>${e(n,{"aria-hidden":`true`}).outerHTML}</ui-select-scroll-down-arrow>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `}export{a as mount};