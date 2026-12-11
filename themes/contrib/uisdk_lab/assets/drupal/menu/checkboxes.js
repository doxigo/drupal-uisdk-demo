import{a as t}from"../chunks/chunk-M6JXTHZX.js";import{a as e,k as u}from"../chunks/chunk-V4LHUZ3D.js";function a(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>View</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-group>
          <ui-menu-group-label>Appearance</ui-menu-group-label>
          <ui-menu-checkbox-item value="status-bar" default-checked>
            <ui-menu-item-indicator keep-mounted>
              ${e(u,{"aria-hidden":"true"}).outerHTML}
            </ui-menu-item-indicator>
            Status bar
          </ui-menu-checkbox-item>
          <ui-menu-checkbox-item value="minimap">
            <ui-menu-item-indicator keep-mounted>
              ${e(u,{"aria-hidden":"true"}).outerHTML}
            </ui-menu-item-indicator>
            Minimap
          </ui-menu-checkbox-item>
        </ui-menu-group>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-checkbox-item value="line-numbers" default-checked>
          <ui-menu-item-indicator keep-mounted>
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-item-indicator>
          Line numbers
        </ui-menu-checkbox-item>
        <ui-menu-checkbox-item value="word-wrap">
          <ui-menu-item-indicator keep-mounted>
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-item-indicator>
          Word wrap
        </ui-menu-checkbox-item>
      </ui-menu-content>
    </ui-menu>
  `);for(let n of i.querySelectorAll("ui-menu-checkbox-item"))n.addEventListener("checkedchange",m=>{t(i,`${n.value} ${m.detail.value?"on":"off"}`)})}export{a as mount};
