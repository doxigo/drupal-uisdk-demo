import{a as l}from"../chunks/chunk-M6JXTHZX.js";var o=[{value:"email",label:"Email only"},{value:"sms",label:"SMS only"},{value:"both",label:"Email and SMS"}];function d(e){e.hasChildNodes()||(e.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Order updates</ui-field-label>
        <ui-field-description>Choose how we tell you about your orders.</ui-field-description>
        <ui-radio-group name="updates" required>
          ${o.map(i=>`
                <label data-slot="label">
                  <ui-radio value="${i.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${i.label}
                </label>
              `).join("")}
        </ui-radio-group>
        <ui-field-error>Choose how to get order updates.</ui-field-error>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Save</button>
      </div>
    </form>
  `);let a=e.querySelector("form");a.addEventListener("submit",i=>{i.preventDefault(),l(e,`Saved updates=${new FormData(a).get("updates")}`)})}export{d as mount};
