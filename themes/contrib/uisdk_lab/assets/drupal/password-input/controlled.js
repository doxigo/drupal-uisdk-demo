import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{D as t,E as a,a as i}from"../chunks/chunk-V4LHUZ3D.js";function l(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Password</ui-field-label>
      <ui-password-input name="password">
        <input />
        <ui-password-input-toggle>
          <button aria-label="Show password">
            ${i(a,{"aria-hidden":"true"}).outerHTML}
            ${i(t,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
    </ui-field>
  `),e.querySelector("ui-password-input").addEventListener("visiblechange",u=>{let{value:d,reason:r}=u.detail;n(e,`${d?"Shown":"Hidden"} (${r})`)})}export{l as mount};
