import{a as s}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as u,l as n}from"../chunks/chunk-V4LHUZ3D.js";var r=[{value:"en",label:"English"},{value:"fr",label:"French"},{value:"de",label:"German"},{value:"ja",label:"Japanese"},{value:"pt",label:"Portuguese"},{value:"es",label:"Spanish"}];function c(e){let l=e.map(t=>r.find(a=>a.value===t)?.label??t);return l.length===0?"Select languages":l.length>2?`${l[0]} and ${l.length-1} more`:l.join(", ")}function g(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Languages</ui-field-label>
      <ui-select multiple default-value="en, ja" placeholder="Select languages">
        <ui-select-trigger>
          <button>
            <ui-select-value>${c(["en","ja"])}</ui-select-value>
            ${i(n,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${r.map(t=>`
                <ui-select-item value="${t.value}">
                  ${t.label}
                  <ui-select-item-indicator>${i(u,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join("")}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `);let l=e.querySelector("ui-select-value");e.querySelector("ui-select").addEventListener("valuechange",t=>{let a=t.detail.value;l.textContent=c(a),s(e,`value: ${JSON.stringify(a)}`)})}export{g as mount};
