import{a as i}from"../chunks/chunk-M6JXTHZX.js";function o(u){u.hasChildNodes()||(u.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>Panel</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-radio-group name="position" default-value="bottom">
          <ui-menu-group-label>Position</ui-menu-group-label>
          ${["Top","Bottom","Right"].map(e=>`
                <ui-menu-radio-item value="${e.toLowerCase()}">
                  <ui-menu-item-indicator></ui-menu-item-indicator>
                  ${e}
                </ui-menu-radio-item>
              `).join("")}
        </ui-menu-radio-group>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-radio-group default-value="comfortable">
          <ui-menu-group-label>Density</ui-menu-group-label>
          ${["Compact","Comfortable"].map(e=>`
                <ui-menu-radio-item value="${e.toLowerCase()}">
                  <ui-menu-item-indicator></ui-menu-item-indicator>
                  ${e}
                </ui-menu-radio-item>
              `).join("")}
        </ui-menu-radio-group>
      </ui-menu-content>
    </ui-menu>
  `);let[n,t]=u.querySelectorAll("ui-menu-radio-group");n.addEventListener("valuechange",e=>i(u,`Panel at the ${e.detail.value}`)),t.addEventListener("valuechange",e=>i(u,`${e.detail.value} density`))}export{o as mount};
