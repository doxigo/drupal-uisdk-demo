import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import"../chunks/menubar-BEwAHH5N.js";function n(n){n.innerHTML=`
    <ui-menubar>
      <ui-menu>
        <ui-menu-trigger>
          <button>File</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-item>New File</ui-menu-item>
          <ui-menu-sub>
            <ui-menu-sub-trigger>
              Share
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </ui-menu-sub-trigger>
            <ui-menu-sub-content>
              <ui-menu-item>Email link</ui-menu-item>
              <ui-menu-item>Messages</ui-menu-item>
            </ui-menu-sub-content>
          </ui-menu-sub>
        </ui-menu-content>
      </ui-menu>
      <ui-menu>
        <ui-menu-trigger>
          <button>Edit</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-item>Undo</ui-menu-item>
          <ui-menu-sub>
            <ui-menu-sub-trigger>
              Find
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </ui-menu-sub-trigger>
            <ui-menu-sub-content>
              <ui-menu-item>Find…</ui-menu-item>
              <ui-menu-item>Find Next</ui-menu-item>
            </ui-menu-sub-content>
          </ui-menu-sub>
        </ui-menu-content>
      </ui-menu>
    </ui-menubar>
  `}export{n as mount};