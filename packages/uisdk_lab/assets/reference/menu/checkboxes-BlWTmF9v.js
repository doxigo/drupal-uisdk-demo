import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";function r(r){r.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>View</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-group>
          <ui-menu-group-label>Appearance</ui-menu-group-label>
          <ui-menu-checkbox-item value="status-bar" default-checked>
            <ui-menu-item-indicator keep-mounted>
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </ui-menu-item-indicator>
            Status bar
          </ui-menu-checkbox-item>
          <ui-menu-checkbox-item value="minimap">
            <ui-menu-item-indicator keep-mounted>
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </ui-menu-item-indicator>
            Minimap
          </ui-menu-checkbox-item>
        </ui-menu-group>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-checkbox-item value="line-numbers" default-checked>
          <ui-menu-item-indicator keep-mounted>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-item-indicator>
          Line numbers
        </ui-menu-checkbox-item>
        <ui-menu-checkbox-item value="word-wrap">
          <ui-menu-item-indicator keep-mounted>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-item-indicator>
          Word wrap
        </ui-menu-checkbox-item>
      </ui-menu-content>
    </ui-menu>
  `;for(let e of r.querySelectorAll(`ui-menu-checkbox-item`))e.addEventListener(`checkedchange`,t=>{n(r,`${e.value} ${t.detail.value?`on`:`off`}`)})}export{r as mount};