import"../chunks/menu-DH5cIJYy.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>File</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-item value="new-tab" shortcut="mod+t">New tab</ui-menu-item>
        <ui-menu-item value="new-window" shortcut="mod+n">New window</ui-menu-item>
        <ui-menu-item value="open" shortcut="mod+o">Open…</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="save" shortcut="mod+s">Save</ui-menu-item>
        <ui-menu-item value="save-as" shortcut="mod+shift+s">Save as…</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="print" shortcut="mod+p">Print…</ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `,t.querySelector(`ui-menu`).addEventListener(`action`,n=>e(t,`Chose ${n.detail.value}`))}export{t as mount};