import{a as c}from"../chunks/chunk-M6JXTHZX.js";import{a as n,k as b}from"../chunks/chunk-V4LHUZ3D.js";var a=["Designer","Engineer","Engineering manager","Product manager","Researcher"];function s(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-combobox allow-custom-value>
      <div data-slot="stack">
        <ui-combobox-label>Job title</ui-combobox-label>
        <ui-combobox-input>
          <input placeholder="Type any title\u2026" />
        </ui-combobox-input>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>Press Enter to use \u201C<span></span>\u201D.</ui-combobox-empty>
        <ui-combobox-list>
          ${a.map(o=>`
                <ui-combobox-item value="${o}">
                  ${o}
                  <ui-combobox-item-indicator>${n(b,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `);let i=e.querySelector("ui-combobox"),m=e.querySelector("ui-combobox-empty span");i.addEventListener("querychange",o=>m.textContent=o.detail.value),i.addEventListener("valuechange",o=>{let{value:t,reason:u}=o.detail;c(e,`${t?`\u201C${t}\u201D`:"No title"} (${u})`)})}export{s as mount};
