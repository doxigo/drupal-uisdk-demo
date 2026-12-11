import{c as a}from"../chunks/chunk-2GAAPPZI.js";var u=["Compare ",{type:"file",value:"src/routes.ts",label:"routes.ts"}," with "],l=()=>new Promise(e=>setTimeout(e,800));function s(e){e.hasChildNodes()||(e.innerHTML=`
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
        <ui-token-input value="${a(u)}">
          <ui-token-input-editor></ui-token-input-editor>
        </ui-token-input>
      </ui-field>
    </div>
  `);let o=e.querySelector("ui-token-input").api,n=()=>o.getValue().find(t=>typeof t!="string"),i={attach:()=>o.insert({type:"file",value:"package.json",label:"package.json"},{at:"end",resolve:l()}),path:()=>{let t=n();t&&o.updateToken(t.id,{label:t.value})},remove:()=>{let t=n();t&&o.removeToken(t.id)},undo:()=>o.undo(),clear:()=>o.clear()};e.querySelector("[data-slot=controls]").addEventListener("mousedown",t=>t.preventDefault()),e.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>i[t.dataset.action]())})}export{s as mount};
