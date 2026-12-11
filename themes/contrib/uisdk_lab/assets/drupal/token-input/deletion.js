import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{G as a,a as i,k as u,l as n}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"whole",label:"Whole"},{value:"select",label:"Select"},{value:"revert",label:"Revert"}],c=[{value:"src/app.tsx",label:"app.tsx",keywords:["src"]},{value:"src/routes.ts",label:"routes.ts",keywords:["src"]},{value:"src/styles.css",label:"styles.css",keywords:["src"]},{value:"README.md",label:"README.md"},{value:"package.json",label:"package.json"}],d=["Explain ",{type:"file",value:"src/routes.ts",label:"routes.ts",data:{trigger:"@"}}," in two sentences."];function v(l){l.hasChildNodes()||(l.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="whole">
          <ui-select-label>Backspace</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${i(n,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content>
            ${s.map(t=>`
                  <ui-select-item value="${t.value}">
                    ${t.label}
                    <ui-select-item-indicator>${i(u,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-field>
        <ui-field-label>Prompt</ui-field-label>
      </ui-field>
    </div>
  `);let e=document.createElement("ui-token-input");e.tokenDeletion="whole",e.defaultValue=d,e.innerHTML=`
    <ui-token-input-editor></ui-token-input-editor>
    <template>
      <ui-token-input-token>
        ${i(a,{"aria-hidden":"true"}).outerHTML}
        <span data-token-label></span>
      </ui-token-input-token>
    </template>
    <ui-trigger-menu>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `,l.querySelector("ui-field").append(e),l.querySelector("ui-trigger-menu").triggers=[{char:"@",type:"file",items:c}],l.querySelector("ui-select").addEventListener("valuechange",t=>{t.detail.value&&(e.tokenDeletion=t.detail.value)}),e.addEventListener("valuechange",t=>{for(let o of t.detail.removed)r(l,`Removed ${o.label} (${e.tokenDeletion})`)})}export{v as mount};
