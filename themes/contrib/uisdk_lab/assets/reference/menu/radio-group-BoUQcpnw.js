import"../chunks/menu-DH5cIJYy.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>Panel</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-radio-group name="position" default-value="bottom">
          <ui-menu-group-label>Position</ui-menu-group-label>
          ${[`Top`,`Bottom`,`Right`].map(e=>`
                <ui-menu-radio-item value="${e.toLowerCase()}">
                  <ui-menu-item-indicator></ui-menu-item-indicator>
                  ${e}
                </ui-menu-radio-item>
              `).join(``)}
        </ui-menu-radio-group>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-radio-group default-value="comfortable">
          <ui-menu-group-label>Density</ui-menu-group-label>
          ${[`Compact`,`Comfortable`].map(e=>`
                <ui-menu-radio-item value="${e.toLowerCase()}">
                  <ui-menu-item-indicator></ui-menu-item-indicator>
                  ${e}
                </ui-menu-radio-item>
              `).join(``)}
        </ui-menu-radio-group>
      </ui-menu-content>
    </ui-menu>
  `;let[n,r]=t.querySelectorAll(`ui-menu-radio-group`);n.addEventListener(`valuechange`,n=>e(t,`Panel at the ${n.detail.value}`)),r.addEventListener(`valuechange`,n=>e(t,`${n.detail.value} density`))}export{t as mount};