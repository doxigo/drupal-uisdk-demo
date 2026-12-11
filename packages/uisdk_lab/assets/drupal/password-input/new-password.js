import{D as u,E as n,a as t,k as i,wa as o}from"../chunks/chunk-V4LHUZ3D.js";var d=[{label:"At least 8 characters",test:e=>e.length>=8},{label:"A number",test:e=>/\d/.test(e)},{label:"An uppercase and a lowercase letter",test:e=>/[a-z]/.test(e)&&/[A-Z]/.test(e)}];function w(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Create a password</ui-field-label>
      <ui-password-input name="new-password">
        <input autocomplete="new-password" />
        <ui-password-input-toggle>
          <button aria-label="Show password">
            ${t(n,{"aria-hidden":"true"}).outerHTML}
            ${t(u,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
      <ul data-slot="stack" aria-label="Password requirements">
        ${d.map(a=>`
              <li data-slot="row">
                ${t(o,{"aria-hidden":"true"}).outerHTML}
                ${t(i,{"aria-hidden":"true"}).outerHTML}
                <span data-slot="visually-hidden" data-rule-status>To do:</span>
                ${a.label}
              </li>
            `).join("")}
      </ul>
    </ui-field>
  `);let l=e.querySelectorAll("li");e.querySelector("ui-password-input").addEventListener("valuechange",a=>{d.forEach((p,s)=>{let r=p.test(a.detail.value);l[s].toggleAttribute("data-met",r),l[s].querySelector("[data-rule-status]").textContent=r?"Done:":"To do:"})})}export{w as mount};
