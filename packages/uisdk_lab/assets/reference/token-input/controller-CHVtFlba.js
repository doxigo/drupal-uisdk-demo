import"../chunks/field-hx8J33oV.js";import{r as e}from"../chunks/token-input-CnVDoNJf.js";var t=[`Compare `,{type:`file`,value:`src/routes.ts`,label:`routes.ts`},` with `],n=()=>new Promise(e=>setTimeout(e,800));function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="attach">Attach File</button>
        <button type="button" data-action="path">Show Path</button>
        <button type="button" data-action="remove">Remove First</button>
        <button type="button" data-action="undo">Undo</button>
        <button type="button" data-action="clear">Clear</button>
      </div>
      <ui-field>
        <ui-field-label>Prompt</ui-field-label>
        <ui-token-input value="${e(t)}">
          <ui-token-input-editor></ui-token-input-editor>
        </ui-token-input>
      </ui-field>
    </div>
  `;let i=r.querySelector(`ui-token-input`).api,a=()=>i.getValue().find(e=>typeof e!=`string`),o={attach:()=>i.insert({type:`file`,value:`package.json`,label:`package.json`},{at:`end`,resolve:n()}),path:()=>{let e=a();e&&i.updateToken(e.id,{label:e.value})},remove:()=>{let e=a();e&&i.removeToken(e.id)},undo:()=>i.undo(),clear:()=>i.clear()};r.querySelector(`[data-slot=controls]`).addEventListener(`mousedown`,e=>e.preventDefault()),r.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>o[e.dataset.action]())})}export{r as mount};