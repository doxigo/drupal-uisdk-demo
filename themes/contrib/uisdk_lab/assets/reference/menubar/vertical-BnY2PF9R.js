import"../chunks/menu-DH5cIJYy.js";import"../chunks/menubar-BEwAHH5N.js";function e(e){e.innerHTML=`
    <ui-menubar orientation="vertical">
      ${[`Inbox`,`Drafts`,`Archive`].map(e=>`
            <ui-menu>
              <ui-menu-trigger>
                <button>${e}</button>
              </ui-menu-trigger>
              <ui-menu-content>
                <ui-menu-item>Open ${e}</ui-menu-item>
                <ui-menu-item>Mark all as read</ui-menu-item>
              </ui-menu-content>
            </ui-menu>
          `).join(``)}
    </ui-menubar>
  `}export{e as mount};