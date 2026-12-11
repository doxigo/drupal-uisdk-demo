import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a as t,n as m}from"../chunks/chunk-V4LHUZ3D.js";function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>Animated</button>
      </ui-menu-trigger>
      <ui-menu-content keep-mounted>
        <ui-menu-item>Back</ui-menu-item>
        <ui-menu-item>Forward</ui-menu-item>
        <ui-menu-item>Reload</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-sub>
          <ui-menu-sub-trigger>
            More tools
            ${t(m,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-sub-trigger>
          <ui-menu-sub-content>
            <ui-menu-item>Save page as\u2026</ui-menu-item>
            <ui-menu-item>Developer tools</ui-menu-item>
          </ui-menu-sub-content>
        </ui-menu-sub>
      </ui-menu-content>
    </ui-menu>
  `);let i=e.querySelector("ui-menu");i.addEventListener("openchange",u=>n(e,u.detail.value?"Opening":"Closing")),i.addEventListener("openchangecomplete",u=>n(e,u.detail.value?"Finished opening":"Finished closing"))}export{a as mount};
