import{c as l}from"../chunks/chunk-2GAAPPZI.js";import{a as u}from"../chunks/chunk-M6JXTHZX.js";var a=[{value:"src/app.tsx",label:"app.tsx",keywords:["src"]},{value:"src/routes.ts",label:"routes.ts",keywords:["src"]},{value:"src/styles.css",label:"styles.css",keywords:["src"]},{value:"README.md",label:"README.md"},{value:"package.json",label:"package.json"}],p=["Explain ",{type:"file",value:"src/routes.ts",label:"routes.ts"}," in two sentences."];function d(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Prompt</ui-field-label>
      <ui-token-input value="${l(p)}">
        <ui-token-input-editor></ui-token-input-editor>
        <ui-trigger-menu>
          <ui-trigger-menu-content>
            <ui-trigger-menu-list></ui-trigger-menu-list>
          </ui-trigger-menu-content>
        </ui-trigger-menu>
      </ui-token-input>
    </ui-field>
  `);let i=e.querySelector("ui-token-input");i.history={limit:50,groupDelay:1e3},i.getTokenDescription=t=>t.type==="file"?"attached file":t.type,e.querySelector("ui-trigger-menu").triggers=[{char:"@",type:"file",items:a}],i.addEventListener("valuechange",t=>{let{value:s,reason:n}=t.detail,r=t.detail.removed.map(o=>o.label).join(", ");u(e,`${l(s)} (${n}${r?`, removed ${r}`:""})`)})}export{d as mount};
