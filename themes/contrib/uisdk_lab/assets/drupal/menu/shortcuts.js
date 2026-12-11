import{a as u}from"../chunks/chunk-M6JXTHZX.js";function n(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>File</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-item value="new-tab" shortcut="mod+t">New tab</ui-menu-item>
        <ui-menu-item value="new-window" shortcut="mod+n">New window</ui-menu-item>
        <ui-menu-item value="open" shortcut="mod+o">Open\u2026</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="save" shortcut="mod+s">Save</ui-menu-item>
        <ui-menu-item value="save-as" shortcut="mod+shift+s">Save as\u2026</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="print" shortcut="mod+p">Print\u2026</ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `),e.querySelector("ui-menu").addEventListener("action",i=>u(e,`Chose ${i.detail.value}`))}export{n as mount};
