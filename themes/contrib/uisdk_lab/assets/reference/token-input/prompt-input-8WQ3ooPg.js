import{r as e}from"../chunks/token-input-CnVDoNJf.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{t as r}from"../chunks/clock-D-QnKywR.js";import{t as i}from"../chunks/code-CD-1bBhO.js";import{t as a}from"../chunks/file-CvpVdIB5.js";import{t as o}from"../chunks/x-B0bUUmIE.js";import{log as s}from"../shared/log-DJU3a264.js";var c=[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]],l=[{value:`src/app.tsx`,label:`app.tsx`,keywords:[`src`]},{value:`src/routes.ts`,label:`routes.ts`,keywords:[`src`]},{value:`src/styles.css`,label:`styles.css`,keywords:[`src`]},{value:`README.md`,label:`README.md`},{value:`package.json`,label:`package.json`}],u=[{value:`search`,label:`search`,arguments:[{name:`query`,hint:`<query>`,required:!0}]},{value:`review`,label:`review`},{value:`summarize`,label:`summarize`}],d=()=>new Promise(e=>setTimeout(e,800));function f(f){f.innerHTML=`
    <form>
      <ui-token-input>
        <div data-slot="card">
          <ui-token-input-editor aria-label="Prompt" placeholder="Ask anything. Type @ or /"></ui-token-input-editor>
          <div data-slot="row">
            <button type="button" data-size="sm">Attach README</button>
            <button type="submit" data-variant="solid" data-size="sm" data-shape="round" aria-label="Send">
              ${t(c,{"aria-hidden":`true`}).outerHTML}
            </button>
          </div>
        </div>
        <ui-trigger-menu>
          <ui-trigger-menu-hint></ui-trigger-menu-hint>
          <ui-trigger-menu-content>
            <ui-trigger-menu-empty>No matches</ui-trigger-menu-empty>
            <ui-trigger-menu-list></ui-trigger-menu-list>
          </ui-trigger-menu-content>
        </ui-trigger-menu>
      </ui-token-input>
    </form>
  `;let p=f.querySelector(`ui-token-input`),m=p.api,h=f.querySelector(`ui-trigger-menu`),[g,_]=f.querySelectorAll(`button`),v=!1,y;p.renderToken=(e,s)=>{s.innerHTML=`
      <ui-token-input-token>
        ${t(e.type===`skill`?i:a,{"aria-hidden":`true`}).outerHTML}
        <span></span>
        ${e.data?.run===`running`?t(r,{"aria-hidden":`true`}).outerHTML:``}
        ${e.data?.run===`done`?t(n,{"aria-hidden":`true`}).outerHTML:``}
        <ui-token-input-token-remove>${t(o,{"aria-hidden":`true`}).outerHTML}</ui-token-input-token-remove>
      </ui-token-input-token>
    `,s.querySelector(`span`).textContent=e.type===`skill`?`/${e.label}`:e.label},h.triggers=[{char:`@`,type:`file`,items:l},{char:`/`,boundary:`start`,type:`skill`,items:u}],h.addEventListener(`itemselect`,e=>{e.detail.trigger===`@`&&e.detail.waitUntil(d())});let b=e=>{v=e,_.disabled=e,_.setAttribute(`aria-label`,e?`Running`:`Send`),_.innerHTML=t(e?r:c,{"aria-hidden":`true`}).outerHTML};return g.addEventListener(`mousedown`,e=>e.preventDefault()),g.addEventListener(`click`,()=>m.insert({type:`file`,value:`README.md`,label:`README.md`},{resolve:d()})),f.querySelector(`form`).addEventListener(`submit`,t=>{if(t.preventDefault(),v||!m.getLabel().trim())return;b(!0);let n=m.getValue().filter(e=>typeof e!=`string`&&e.type===`skill`);for(let e of n)m.updateToken(e.id,{data:{...e.data,run:`running`}});y=setTimeout(()=>{for(let e of n)m.updateToken(e.id,{data:{...e.data,run:`done`}});s(f,`Sent ${e(m.getValue())}`),m.clear(),b(!1)},1500)}),()=>clearTimeout(y)}export{f as mount};