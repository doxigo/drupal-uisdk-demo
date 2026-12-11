function u(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-menubar orientation="vertical">
      ${["Inbox","Drafts","Archive"].map(n=>`
            <ui-menu>
              <ui-menu-trigger>
                <button>${n}</button>
              </ui-menu-trigger>
              <ui-menu-content>
                <ui-menu-item>Open ${n}</ui-menu-item>
                <ui-menu-item>Mark all as read</ui-menu-item>
              </ui-menu-content>
            </ui-menu>
          `).join("")}
    </ui-menubar>
  `)}export{u as mount};
