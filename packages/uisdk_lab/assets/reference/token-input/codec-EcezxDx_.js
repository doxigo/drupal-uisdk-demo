import"../chunks/field-hx8J33oV.js";import{r as e,t}from"../chunks/token-input-CnVDoNJf.js";import{log as n}from"../shared/log-DJU3a264.js";var r={format:e=>`<@${e.value}>`,parse:e=>e.split(/(<@[\w.-]+>)/).map(e=>{let t=/^<@([\w.-]+)>$/.exec(e)?.[1];return t?{type:`mention`,value:t,label:`@${t}`}:e})},i=t(`Ping <@hollis> and <@ines> about the launch`,r);function a(t){t.innerHTML=`
    <ui-field>
      <ui-field-label>Message</ui-field-label>
    </ui-field>
  `;let a=document.createElement(`ui-token-input`);a.codec=r,a.setAttribute(`copy`,`label`),a.defaultValue=i,a.innerHTML=`<ui-token-input-editor></ui-token-input-editor>`,a.addEventListener(`valuechange`,i=>n(t,e(i.detail.value,r))),t.querySelector(`ui-field`).append(a)}export{a as mount};