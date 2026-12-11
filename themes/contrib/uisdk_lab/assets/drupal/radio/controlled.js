import{a as i}from"../chunks/chunk-M6JXTHZX.js";var t=[{value:"starter",label:"Starter"},{value:"pro",label:"Pro"},{value:"team",label:"Team"}];function n(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Choose Team</button>
      </div>
      <ui-field>
        <ui-field-label>Plan</ui-field-label>
        <ui-radio-group default-value="pro">
          ${t.map(a=>`
                <label data-slot="label">
                  <ui-radio value="${a.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${a.label}
                </label>
              `).join("")}
        </ui-radio-group>
      </ui-field>
    </div>
  `);let l=e.querySelector("ui-radio-group");e.querySelector("[data-slot=controls] button").addEventListener("click",()=>l.api.setValue("team")),l.addEventListener("valuechange",a=>{let{value:o,reason:u}=a.detail;i(e,`${t.find(d=>d.value===o)?.label??"None"} (${u})`)})}export{n as mount};
