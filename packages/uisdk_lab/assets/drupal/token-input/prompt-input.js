import{c as T}from"../chunks/chunk-2GAAPPZI.js";import{a as v}from"../chunks/chunk-M6JXTHZX.js";import{G as b,a as n,f as l,k,v as s,w as y,wa as f}from"../chunks/chunk-V4LHUZ3D.js";var E=[{value:"src/app.tsx",label:"app.tsx",keywords:["src"]},{value:"src/routes.ts",label:"routes.ts",keywords:["src"]},{value:"src/styles.css",label:"styles.css",keywords:["src"]},{value:"README.md",label:"README.md"},{value:"package.json",label:"package.json"}],L=[{value:"search",label:"search",arguments:[{name:"query",hint:"<query>",required:!0}]},{value:"review",label:"review"},{value:"summarize",label:"summarize"}],h=()=>new Promise(t=>setTimeout(t,800));function H(t){t.hasChildNodes()||(t.innerHTML=`
    <form>
      <ui-token-input>
        <div data-slot="card">
          <ui-token-input-editor aria-label="Prompt" placeholder="Ask anything. Type @ or /"></ui-token-input-editor>
          <div data-slot="row">
            <button type="button" data-size="sm">Attach README</button>
            <button type="submit" data-variant="solid" data-size="sm" data-shape="round" aria-label="Send">
              ${n(l,{"aria-hidden":"true"}).outerHTML}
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
  `);let o=t.querySelector("ui-token-input"),r=o.api,d=t.querySelector("ui-trigger-menu"),[m,u]=t.querySelectorAll("button"),p=!1,c;o.renderToken=(e,a)=>{a.innerHTML=`
      <ui-token-input-token>
        ${n(e.type==="skill"?y:b,{"aria-hidden":"true"}).outerHTML}
        <span></span>
        ${e.data?.run==="running"?n(s,{"aria-hidden":"true"}).outerHTML:""}
        ${e.data?.run==="done"?n(k,{"aria-hidden":"true"}).outerHTML:""}
        <ui-token-input-token-remove>${n(f,{"aria-hidden":"true"}).outerHTML}</ui-token-input-token-remove>
      </ui-token-input-token>
    `,a.querySelector("span").textContent=e.type==="skill"?`/${e.label}`:e.label},d.triggers=[{char:"@",type:"file",items:E},{char:"/",boundary:"start",type:"skill",items:L}],d.addEventListener("itemselect",e=>{e.detail.trigger==="@"&&e.detail.waitUntil(h())});let g=e=>{p=e,u.disabled=e,u.setAttribute("aria-label",e?"Running":"Send"),u.innerHTML=n(e?s:l,{"aria-hidden":"true"}).outerHTML};return m.addEventListener("mousedown",e=>e.preventDefault()),m.addEventListener("click",()=>r.insert({type:"file",value:"README.md",label:"README.md"},{resolve:h()})),t.querySelector("form").addEventListener("submit",e=>{if(e.preventDefault(),p||!r.getLabel().trim())return;g(!0);let a=r.getValue().filter(i=>typeof i!="string"&&i.type==="skill");for(let i of a)r.updateToken(i.id,{data:{...i.data,run:"running"}});c=setTimeout(()=>{for(let i of a)r.updateToken(i.id,{data:{...i.data,run:"done"}});v(t,`Sent ${T(r.getValue())}`),r.clear(),g(!1)},1500)}),()=>clearTimeout(c)}export{H as mount};
