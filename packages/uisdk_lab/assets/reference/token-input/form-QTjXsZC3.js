import"../chunks/field-hx8J33oV.js";import{r as e}from"../chunks/token-input-CnVDoNJf.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{log as r}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";var i=[`Explain `,{type:`file`,value:`src/routes.ts`,label:`routes.ts`},` in two sentences.`];function a(a){let o=crypto.randomUUID();a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Disabled
        </label>
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Read-only
        </label>
      </div>
      <div data-slot="stack">
        <ui-field>
          <ui-field-label>Prompt</ui-field-label>
          <ui-token-input form="${o}" name="prompt" required value="${e(i)}">
            <ui-token-input-editor></ui-token-input-editor>
          </ui-token-input>
        </ui-field>
        <form id="${o}" data-slot="row">
          <button type="submit" data-variant="solid">Submit</button>
          <button type="reset">Reset</button>
        </form>
      </div>
    </div>
  `;let s=a.querySelector(`ui-field`),c=a.querySelector(`ui-token-input`),[l,u]=a.querySelectorAll(`ui-checkbox`);l.addEventListener(`checkedchange`,e=>{s.toggleAttribute(`disabled`,e.detail.value===!0)}),u.addEventListener(`checkedchange`,e=>{c.toggleAttribute(`read-only`,e.detail.value===!0)});let d=a.querySelector(`form`);d.addEventListener(`submit`,e=>{e.preventDefault(),r(a,`Submitted ${new FormData(d).get(`prompt`)??``}`)})}export{a as mount};