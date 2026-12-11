import"../chunks/menu-DH5cIJYy.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-menu>
      <ui-menu-context-trigger tabindex="0">Right-click or long-press here</ui-menu-context-trigger>
      <ui-menu-content>
        <ui-menu-item value="back">Back</ui-menu-item>
        <ui-menu-item value="forward" disabled>Forward</ui-menu-item>
        <ui-menu-item value="reload">Reload</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="save">Save page as…</ui-menu-item>
        <ui-menu-item value="print">Print…</ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `,t.querySelector(`ui-menu`).addEventListener(`action`,n=>e(t,`Chose ${n.detail.value}`))}export{t as mount};