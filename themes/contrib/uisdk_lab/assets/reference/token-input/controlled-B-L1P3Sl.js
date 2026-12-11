import"../chunks/field-hx8J33oV.js";import{r as e}from"../chunks/token-input-CnVDoNJf.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{log as t}from"../shared/log-DJU3a264.js";var n=[{value:`src/app.tsx`,label:`app.tsx`,keywords:[`src`]},{value:`src/routes.ts`,label:`routes.ts`,keywords:[`src`]},{value:`src/styles.css`,label:`styles.css`,keywords:[`src`]},{value:`README.md`,label:`README.md`},{value:`package.json`,label:`package.json`}],r=[`Explain `,{type:`file`,value:`src/routes.ts`,label:`routes.ts`},` in two sentences.`];function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Prompt</ui-field-label>
      <ui-token-input value="${e(r)}">
        <ui-token-input-editor></ui-token-input-editor>
        <ui-trigger-menu>
          <ui-trigger-menu-content>
            <ui-trigger-menu-list></ui-trigger-menu-list>
          </ui-trigger-menu-content>
        </ui-trigger-menu>
      </ui-token-input>
    </ui-field>
  `;let a=i.querySelector(`ui-token-input`);a.history={limit:50,groupDelay:1e3},a.getTokenDescription=e=>e.type===`file`?`attached file`:e.type,i.querySelector(`ui-trigger-menu`).triggers=[{char:`@`,type:`file`,items:n}],a.addEventListener(`valuechange`,n=>{let{value:r,reason:a}=n.detail,o=n.detail.removed.map(e=>e.label).join(`, `);t(i,`${e(r)} (${a}${o?`, removed ${o}`:``})`)})}export{i as mount};