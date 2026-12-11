import"../chunks/field-hx8J33oV.js";import{n as e,t}from"../chunks/password-input-BfOUeOm_.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";import{t as r}from"../chunks/check-BSYQwjAk.js";import{t as i}from"../chunks/x-B0bUUmIE.js";var a=[{label:`At least 8 characters`,test:e=>e.length>=8},{label:`A number`,test:e=>/\d/.test(e)},{label:`An uppercase and a lowercase letter`,test:e=>/[a-z]/.test(e)&&/[A-Z]/.test(e)}];function o(o){o.innerHTML=`
    <ui-field>
      <ui-field-label>Create a password</ui-field-label>
      <ui-password-input name="new-password">
        <input autocomplete="new-password" />
        <ui-password-input-toggle>
          <button aria-label="Show password">
            ${n(t,{"aria-hidden":`true`}).outerHTML}
            ${n(e,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
      <ul data-slot="stack" aria-label="Password requirements">
        ${a.map(e=>`
              <li data-slot="row">
                ${n(i,{"aria-hidden":`true`}).outerHTML}
                ${n(r,{"aria-hidden":`true`}).outerHTML}
                <span data-slot="visually-hidden" data-rule-status>To do:</span>
                ${e.label}
              </li>
            `).join(``)}
      </ul>
    </ui-field>
  `;let s=o.querySelectorAll(`li`);o.querySelector(`ui-password-input`).addEventListener(`valuechange`,e=>{a.forEach((t,n)=>{let r=t.test(e.detail.value);s[n].toggleAttribute(`data-met`,r),s[n].querySelector(`[data-rule-status]`).textContent=r?`Done:`:`To do:`})})}export{o as mount};