import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{log as n}from"../shared/log-DJU3a264.js";function r(r){r.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>Edit</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-item value="undo" shortcut="mod+z">Undo</ui-menu-item>
        <ui-menu-item value="redo" shortcut="mod+shift+z">Redo</ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-sub>
          <ui-menu-sub-trigger>
            Find
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-sub-trigger>
          <ui-menu-sub-content>
            <ui-menu-item value="find" shortcut="mod+f">Find…</ui-menu-item>
            <ui-menu-item value="find-next" shortcut="mod+g">Find next</ui-menu-item>
            <ui-menu-item value="find-previous" shortcut="mod+shift+g">Find previous</ui-menu-item>
          </ui-menu-sub-content>
        </ui-menu-sub>
        <ui-menu-sub>
          <ui-menu-sub-trigger>
            Transform
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-sub-trigger>
          <ui-menu-sub-content>
            <ui-menu-sub>
              <ui-menu-sub-trigger>
                Case
                ${e(t,{"aria-hidden":`true`}).outerHTML}
              </ui-menu-sub-trigger>
              <ui-menu-sub-content>
                <ui-menu-item value="uppercase">Uppercase</ui-menu-item>
                <ui-menu-item value="lowercase">Lowercase</ui-menu-item>
              </ui-menu-sub-content>
            </ui-menu-sub>
            <ui-menu-item value="trim">Trim whitespace</ui-menu-item>
          </ui-menu-sub-content>
        </ui-menu-sub>
      </ui-menu-content>
    </ui-menu>
  `,r.querySelector(`ui-menu`).addEventListener(`action`,e=>n(r,`Chose ${e.detail.value}`))}export{r as mount};