import{a as o}from"../chunks/chunk-M6JXTHZX.js";function a(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Post title</ui-field-label>
        <ui-input>
          <input />
        </ui-input>
      </ui-field>
      <ui-tooltip>
        <ui-tooltip-trigger><button data-variant="solid" aria-disabled="true">Publish</button></ui-tooltip-trigger>
        <ui-tooltip-content side="right">Add a title to publish</ui-tooltip-content>
      </ui-tooltip>
    </div>
  `);let l=t.querySelector("input"),n=t.querySelector("ui-tooltip"),i=t.querySelector("button"),e=()=>l.value.trim();l.addEventListener("input",()=>{let u=!e();u?i.setAttribute("aria-disabled","true"):i.removeAttribute("aria-disabled"),n.disabled=!u}),i.addEventListener("click",()=>{e()&&o(t,`Published \u201C${e()}\u201D`)})}export{a as mount};
