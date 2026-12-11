import"../chunks/menu-DH5cIJYy.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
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
  `,t.querySelector(`ui-menu`).addEventListener(`action`,n=>e(t,`Chose ${n.detail.value}`))}export{t as mount};