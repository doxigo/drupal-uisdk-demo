import{a as l,k as n}from"../chunks/chunk-V4LHUZ3D.js";var r=[{value:"all",label:"Everything",description:"Every message and update."},{value:"mentions",label:"Mentions",description:"Only when someone mentions you."},{value:"none",label:"Nothing",description:"Turn notifications off."}];function u(i){let a=crypto.randomUUID();i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-field-label>Notify me about</ui-field-label>
      <ui-radio-group default-value="mentions">
        ${r.map(e=>`
              <ui-radio
                value="${e.value}"
                aria-labelledby="${a}-${e.value}-label"
                aria-describedby="${a}-${e.value}-description"
              >
                <span data-slot="stack">
                  <span id="${a}-${e.value}-label">${e.label}</span>
                  <span data-slot="hint" id="${a}-${e.value}-description">${e.description}</span>
                </span>
                ${l(n,{"aria-hidden":"true"}).outerHTML}
              </ui-radio>
            `).join("")}
      </ui-radio-group>
    </ui-field>
  `);let t=e=>{e.querySelector("svg").toggleAttribute("data-checked",e.hasAttribute("data-checked"))};i.querySelectorAll("ui-radio").forEach(e=>{new MutationObserver(()=>t(e)).observe(e,{attributeFilter:["data-checked"]}),t(e)})}export{u as mount};
