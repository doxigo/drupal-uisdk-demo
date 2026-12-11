import{a as n,l as a}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"account",label:"Account",content:"Your name, email address and profile photo."},{value:"security",label:"Security",content:"Your password, passkeys and two-factor authentication."},{value:"sessions",label:"Sessions",content:"Devices signed in to your account in the last 30 days."}];function d(t){t.hasChildNodes()||(t.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Review security</button>
      </div>
      <ui-accordion multiple default-value="account">
        ${u.map(e=>`
              <ui-accordion-item value="${e.value}">
                <ui-accordion-header>
                  <h3>
                    <ui-accordion-trigger>
                      <button type="button" aria-expanded="${e.value==="account"}">
                        ${e.label}
                        ${n(a,{"aria-hidden":"true"}).outerHTML}
                      </button>
                    </ui-accordion-trigger>
                  </h3>
                </ui-accordion-header>
                <ui-accordion-panel${e.value==="account"?"":" hidden"}>
                  ${e.content}
                </ui-accordion-panel>
              </ui-accordion-item>`).join("")}
      </ui-accordion>
    </div>
  `);let o=t.querySelector("ui-accordion");t.querySelector("[data-slot=controls] button").addEventListener("click",()=>o.api.open("security")),o.addEventListener("openchange",e=>{let i=e.detail.value,c=e.target.getAttribute("value");!i&&c==="security"&&!window.confirm("Close the security settings?")&&e.preventDefault()},{capture:!0})}export{d as mount};
