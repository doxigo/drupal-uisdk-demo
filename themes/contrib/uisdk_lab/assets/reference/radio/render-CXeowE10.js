import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[{value:`all`,label:`Everything`,description:`Every message and update.`},{value:`mentions`,label:`Mentions`,description:`Only when someone mentions you.`},{value:`none`,label:`Nothing`,description:`Turn notifications off.`}];function r(r){let i=crypto.randomUUID();r.innerHTML=`
    <ui-field>
      <ui-field-label>Notify me about</ui-field-label>
      <ui-radio-group default-value="mentions">
        ${n.map(n=>`
              <ui-radio
                value="${n.value}"
                aria-labelledby="${i}-${n.value}-label"
                aria-describedby="${i}-${n.value}-description"
              >
                <span data-slot="stack">
                  <span id="${i}-${n.value}-label">${n.label}</span>
                  <span data-slot="hint" id="${i}-${n.value}-description">${n.description}</span>
                </span>
                ${e(t,{"aria-hidden":`true`}).outerHTML}
              </ui-radio>
            `).join(``)}
      </ui-radio-group>
    </ui-field>
  `;let a=e=>{e.querySelector(`svg`).toggleAttribute(`data-checked`,e.hasAttribute(`data-checked`))};r.querySelectorAll(`ui-radio`).forEach(e=>{new MutationObserver(()=>a(e)).observe(e,{attributeFilter:[`data-checked`]}),a(e)})}export{r as mount};