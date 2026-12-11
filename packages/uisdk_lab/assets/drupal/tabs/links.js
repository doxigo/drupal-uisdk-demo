var a=[{value:"overview",href:"#project-overview",label:"Overview",content:"Hollis Grant started this project in March. It has 14 open issues."},{value:"activity",href:"#project-activity",label:"Activity",content:"Wren Takahashi merged 3 pull requests and closed 5 issues this week."},{value:"members",href:"#project-members",label:"Members",content:"Hollis Grant owns the project. Wren Takahashi and 3 others can edit it."}];function i(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-tabs default-value="overview">
      <ui-tabs-list aria-label="Project">
        ${a.map(e=>`
              <ui-tabs-tab value="${e.value}">
                <a href="${e.href}">${e.label}</a>
              </ui-tabs-tab>`).join("")}
        <ui-tabs-indicator></ui-tabs-indicator>
      </ui-tabs-list>
      ${a.map(e=>`<ui-tabs-panel value="${e.value}">${e.content}</ui-tabs-panel>`).join("")}
    </ui-tabs>
  `)}export{i as mount};
