import{D as t,E as u,a as i}from"../chunks/chunk-V4LHUZ3D.js";function o(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Wi-Fi password</ui-field-label>
      <ui-password-input name="wifi-password" default-visible default-value="maple-orbit-42">
        <input autocomplete="new-password" />
        <ui-password-input-toggle>
          <button aria-label="Show password">
            ${i(u,{"aria-hidden":"true"}).outerHTML}
            ${i(t,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
      <ui-field-description>Guests read it from here, so it starts shown.</ui-field-description>
    </ui-field>
  `)}export{o as mount};
