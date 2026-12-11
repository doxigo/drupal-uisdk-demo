import{a}from"../chunks/chunk-M6JXTHZX.js";import{a as t,k as l}from"../chunks/chunk-V4LHUZ3D.js";var c=[{value:"email",label:"Email"},{value:"sms",label:"SMS"},{value:"push",label:"Push notifications"}];function b(e){e.hasChildNodes()||(e.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Notifications</ui-field-label>
        <ui-field-description>Choose how we tell you about your orders.</ui-field-description>
        <ui-checkbox-group name="notifications" required>
          ${c.map(i=>`
                <label data-slot="label">
                  <ui-checkbox value="${i.value}">
                    <ui-checkbox-indicator>
                      ${t(l,{"aria-hidden":"true"}).outerHTML}
                    </ui-checkbox-indicator>
                  </ui-checkbox>
                  ${i.label}
                </label>
              `).join("")}
        </ui-checkbox-group>
        <div>
          <ui-field-error>Choose at least one way to be notified.</ui-field-error>
        </div>
      </ui-field>
      <button type="submit">Save</button>
    </form>
  `);let o=e.querySelector("form");o.addEventListener("submit",i=>{i.preventDefault();let u=[...new FormData(o)].map(([r,n])=>`${r}=${n}`);a(e,`Saved ${u.join("&")}`)})}export{b as mount};
