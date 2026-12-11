import{a as e,k as i,l as u,la as l,ma as r,na as c}from"../chunks/chunk-V4LHUZ3D.js";function a(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-field>
      <ui-field-label>Text alignment</ui-field-label>
      <ui-select default-value="start">
        <ui-select-trigger>
          <button>
            <ui-select-value-icon></ui-select-value-icon>
            <ui-select-value></ui-select-value>
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-item value="start">
            <ui-select-item-icon mirror>${e(c,{"aria-hidden":"true"}).outerHTML}</ui-select-item-icon>
            Start
            <ui-select-item-indicator>${e(i,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
          </ui-select-item>
          <ui-select-item value="center">
            <ui-select-item-icon>${e(l,{"aria-hidden":"true"}).outerHTML}</ui-select-item-icon>
            Center
            <ui-select-item-indicator>${e(i,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
          </ui-select-item>
          <ui-select-item value="end">
            <ui-select-item-icon mirror>${e(r,{"aria-hidden":"true"}).outerHTML}</ui-select-item-icon>
            End
            <ui-select-item-indicator>${e(i,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
          </ui-select-item>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `)}export{a as mount};
