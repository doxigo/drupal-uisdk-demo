import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{D as i,E as n,a}from"../chunks/chunk-V4LHUZ3D.js";function r(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="suggest">Suggest</button>
        <button type="button" data-action="toggle">Toggle</button>
        <button type="button" data-action="clear">Clear</button>
        <button type="button" data-action="read">Read</button>
        <button type="button" data-action="focus">Focus</button>
      </div>
      <ui-field>
        <ui-field-label>New password</ui-field-label>
        <ui-password-input name="new-password">
          <input autocomplete="new-password" />
          <ui-password-input-toggle>
            <button aria-label="Show password">
              ${a(n,{"aria-hidden":"true"}).outerHTML}
              ${a(i,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-password-input-toggle>
        </ui-password-input>
      </ui-field>
    </div>
  `);let t=e.querySelector("ui-password-input").api,s={suggest:()=>{t.setValue("plum-kettle-orbit-42"),t.setVisible(!0)},toggle:()=>t.toggleVisible(),clear:()=>t.clear(),read:()=>u(e,`${t.getValue().length} characters, ${t.isVisible()?"shown":"hidden"}`),focus:()=>t.focus()};e.querySelectorAll("[data-action]").forEach(o=>{o.addEventListener("click",()=>s[o.dataset.action]())})}export{r as mount};
