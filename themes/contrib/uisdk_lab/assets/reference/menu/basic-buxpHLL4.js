import"../chunks/menu-DH5cIJYy.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>Open Menu</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-group>
          <ui-menu-group-label>Project</ui-menu-group-label>
          <ui-menu-item value="overview">Overview</ui-menu-item>
          <ui-menu-item value="members">Members</ui-menu-item>
          <ui-menu-item value="settings">Settings</ui-menu-item>
        </ui-menu-group>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-group>
          <ui-menu-group-label>Help</ui-menu-group-label>
          <ui-menu-item value="docs">Documentation</ui-menu-item>
          <ui-menu-item value="feedback">Send feedback</ui-menu-item>
        </ui-menu-group>
      </ui-menu-content>
    </ui-menu>
  `,t.querySelector(`ui-menu`).addEventListener(`action`,n=>e(t,`Chose ${n.detail.value}`))}export{t as mount};