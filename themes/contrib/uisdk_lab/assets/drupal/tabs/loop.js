var e=[{value:"day",label:"Day",content:"128 visitors today, up 12% from yesterday."},{value:"week",label:"Week",content:"1,024 visitors this week, up 8% from last week."},{value:"month",label:"Month",content:"4,210 visitors this month, down 3% from last month."},{value:"year",label:"Year",content:"48,930 visitors this year, up 21% from last year."}];function l(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-tabs default-value="day" loop="false">
      <ui-tabs-list aria-label="Range">
        ${e.map(t=>`
              <ui-tabs-tab value="${t.value}">
                <button type="button">${t.label}</button>
              </ui-tabs-tab>`).join("")}
      </ui-tabs-list>
      ${e.map(t=>`<ui-tabs-panel value="${t.value}">${t.content}</ui-tabs-panel>`).join("")}
    </ui-tabs>
  `)}export{l as mount};
