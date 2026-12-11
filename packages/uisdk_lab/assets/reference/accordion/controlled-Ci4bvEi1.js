import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`account`,label:`Account`,content:`Your name, email address and profile photo.`},{value:`security`,label:`Security`,content:`Your password, passkeys and two-factor authentication.`},{value:`sessions`,label:`Sessions`,content:`Devices signed in to your account in the last 30 days.`}];function r(r){r.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Review security</button>
      </div>
      <ui-accordion multiple default-value="account">
        ${n.map(n=>`
              <ui-accordion-item value="${n.value}">
                <ui-accordion-header>
                  <h3>
                    <ui-accordion-trigger>
                      <button type="button" aria-expanded="${n.value===`account`}">
                        ${n.label}
                        ${e(t,{"aria-hidden":`true`}).outerHTML}
                      </button>
                    </ui-accordion-trigger>
                  </h3>
                </ui-accordion-header>
                <ui-accordion-panel${n.value===`account`?``:` hidden`}>
                  ${n.content}
                </ui-accordion-panel>
              </ui-accordion-item>`).join(``)}
      </ui-accordion>
    </div>
  `;let i=r.querySelector(`ui-accordion`);r.querySelector(`[data-slot=controls] button`).addEventListener(`click`,()=>i.api.open(`security`)),i.addEventListener(`openchange`,e=>{let t=e.detail.value,n=e.target.getAttribute(`value`);!t&&n===`security`&&!window.confirm(`Close the security settings?`)&&e.preventDefault()},{capture:!0})}export{r as mount};