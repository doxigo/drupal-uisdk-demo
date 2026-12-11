import{a as u}from"../chunks/chunk-M6JXTHZX.js";function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>Share</button>
      </ui-menu-trigger>
      <ui-menu-content side-offset="10">
        <ui-menu-arrow></ui-menu-arrow>
        <ui-menu-item value="copy">Copy link</ui-menu-item>
        <ui-menu-item value="email">Send by email</ui-menu-item>
        <ui-menu-item value="embed">Embed</ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `),e.querySelector("ui-menu").addEventListener("action",i=>u(e,`Chose ${i.detail.value}`))}export{m as mount};
