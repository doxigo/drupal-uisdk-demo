import"../chunks/tabs-BSA9NoU8.js";var e=[{value:`day`,label:`Day`,content:`128 visitors today, up 12% from yesterday.`},{value:`week`,label:`Week`,content:`1,024 visitors this week, up 8% from last week.`},{value:`month`,label:`Month`,content:`4,210 visitors this month, down 3% from last month.`},{value:`year`,label:`Year`,content:`48,930 visitors this year, up 21% from last year.`}];function t(t){t.innerHTML=`
    <ui-tabs default-value="day" loop="false">
      <ui-tabs-list aria-label="Range">
        ${e.map(e=>`
              <ui-tabs-tab value="${e.value}">
                <button type="button">${e.label}</button>
              </ui-tabs-tab>`).join(``)}
      </ui-tabs-list>
      ${e.map(e=>`<ui-tabs-panel value="${e.value}">${e.content}</ui-tabs-panel>`).join(``)}
    </ui-tabs>
  `}export{t as mount};