import{a as u}from"../chunks/chunk-M6JXTHZX.js";function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-menu>
      <ui-menu-context-trigger tabindex="0">Right-click or long-press here</ui-menu-context-trigger>
      <ui-menu-content>
        <ui-menu-item value="back">Back</ui-menu-item>
        <ui-menu-item value="forward" disabled>Forward</ui-menu-item>
        <ui-menu-item value="reload">Reload</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="save">Save page as\u2026</ui-menu-item>
        <ui-menu-item value="print">Print\u2026</ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `),e.querySelector("ui-menu").addEventListener("action",i=>u(e,`Chose ${i.detail.value}`))}export{m as mount};
