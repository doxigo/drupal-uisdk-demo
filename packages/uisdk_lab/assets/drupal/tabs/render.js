var n=[{value:"inbox",label:"Inbox",count:12,content:"12 conversations, 3 of them unread."},{value:"unread",label:"Unread",count:3,content:"Hollis Grant, In\xE8s Moreau and Kofi Mensah wrote to you."},{value:"archived",label:"Archived",count:0,content:"Nothing archived yet. Archived mail stays searchable."}];function e(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-tabs default-value="inbox">
      <ui-tabs-list aria-label="Mail">
        ${n.map(a=>`
              <ui-tabs-tab value="${a.value}">
                <button type="button">
                  ${a.label}
                  ${a.count>0?`<span data-slot="badge">${a.count}</span>`:""}
                </button>
              </ui-tabs-tab>`).join("")}
      </ui-tabs-list>
      ${n.map(a=>`<ui-tabs-panel value="${a.value}">${a.content}</ui-tabs-panel>`).join("")}
    </ui-tabs>
  `)}export{e as mount};
