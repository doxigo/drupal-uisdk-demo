import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import"../chunks/token-input-CnVDoNJf.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/file-CvpVdIB5.js";import{log as i}from"../shared/log-DJU3a264.js";var a=[{value:`whole`,label:`Whole`},{value:`select`,label:`Select`},{value:`revert`,label:`Revert`}],o=[{value:`src/app.tsx`,label:`app.tsx`,keywords:[`src`]},{value:`src/routes.ts`,label:`routes.ts`,keywords:[`src`]},{value:`src/styles.css`,label:`styles.css`,keywords:[`src`]},{value:`README.md`,label:`README.md`},{value:`package.json`,label:`package.json`}],s=[`Explain `,{type:`file`,value:`src/routes.ts`,label:`routes.ts`,data:{trigger:`@`}},` in two sentences.`];function c(c){c.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="whole">
          <ui-select-label>Backspace</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content>
            ${a.map(n=>`
                  <ui-select-item value="${n.value}">
                    ${n.label}
                    <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join(``)}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-field>
        <ui-field-label>Prompt</ui-field-label>
      </ui-field>
    </div>
  `;let l=document.createElement(`ui-token-input`);l.tokenDeletion=`whole`,l.defaultValue=s,l.innerHTML=`
    <ui-token-input-editor></ui-token-input-editor>
    <template>
      <ui-token-input-token>
        ${e(r,{"aria-hidden":`true`}).outerHTML}
        <span data-token-label></span>
      </ui-token-input-token>
    </template>
    <ui-trigger-menu>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `,c.querySelector(`ui-field`).append(l),c.querySelector(`ui-trigger-menu`).triggers=[{char:`@`,type:`file`,items:o}],c.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{e.detail.value&&(l.tokenDeletion=e.detail.value)}),l.addEventListener(`valuechange`,e=>{for(let t of e.detail.removed)i(c,`Removed ${t.label} (${l.tokenDeletion})`)})}export{c as mount};