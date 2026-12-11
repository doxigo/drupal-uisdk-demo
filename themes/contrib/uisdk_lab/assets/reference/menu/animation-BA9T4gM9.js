import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{log as n}from"../shared/log-DJU3a264.js";function r(r){r.innerHTML=`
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
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-sub-trigger>
          <ui-menu-sub-content>
            <ui-menu-item>Save page as…</ui-menu-item>
            <ui-menu-item>Developer tools</ui-menu-item>
          </ui-menu-sub-content>
        </ui-menu-sub>
      </ui-menu-content>
    </ui-menu>
  `;let i=r.querySelector(`ui-menu`);i.addEventListener(`openchange`,e=>n(r,e.detail.value?`Opening`:`Closing`)),i.addEventListener(`openchangecomplete`,e=>n(r,e.detail.value?`Finished opening`:`Finished closing`))}export{r as mount};