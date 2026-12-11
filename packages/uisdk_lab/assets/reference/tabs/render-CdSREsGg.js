import"../chunks/tabs-BSA9NoU8.js";var e=[{value:`inbox`,label:`Inbox`,count:12,content:`12 conversations, 3 of them unread.`},{value:`unread`,label:`Unread`,count:3,content:`Hollis Grant, Inès Moreau and Kofi Mensah wrote to you.`},{value:`archived`,label:`Archived`,count:0,content:`Nothing archived yet. Archived mail stays searchable.`}];function t(t){t.innerHTML=`
    <ui-tabs default-value="inbox">
      <ui-tabs-list aria-label="Mail">
        ${e.map(e=>`
              <ui-tabs-tab value="${e.value}">
                <button type="button">
                  ${e.label}
                  ${e.count>0?`<span data-slot="badge">${e.count}</span>`:``}
                </button>
              </ui-tabs-tab>`).join(``)}
      </ui-tabs-list>
      ${e.map(e=>`<ui-tabs-panel value="${e.value}">${e.content}</ui-tabs-panel>`).join(``)}
    </ui-tabs>
  `}export{t as mount};