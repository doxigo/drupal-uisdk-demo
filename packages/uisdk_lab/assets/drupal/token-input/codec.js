import{a as o,c as a}from"../chunks/chunk-2GAAPPZI.js";import{a as l}from"../chunks/chunk-M6JXTHZX.js";var n={format:t=>`<@${t.value}>`,parse:t=>t.split(/(<@[\w.-]+>)/).map(e=>{let i=/^<@([\w.-]+)>$/.exec(e)?.[1];return i?{type:"mention",value:i,label:`@${i}`}:e})},u=o("Ping <@hollis> and <@ines> about the launch",n);function r(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-field>
      <ui-field-label>Message</ui-field-label>
    </ui-field>
  `);let e=document.createElement("ui-token-input");e.codec=n,e.setAttribute("copy","label"),e.defaultValue=u,e.innerHTML="<ui-token-input-editor></ui-token-input-editor>",e.addEventListener("valuechange",i=>l(t,a(i.detail.value,n))),t.querySelector("ui-field").append(e)}export{r as mount};
