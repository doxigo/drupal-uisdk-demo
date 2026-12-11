import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a as u,k as d}from"../chunks/chunk-V4LHUZ3D.js";var o=[{value:"mon",label:"Monday"},{value:"tue",label:"Tuesday"},{value:"wed",label:"Wednesday"},{value:"thu",label:"Thursday"},{value:"fri",label:"Friday"},{value:"sat",label:"Saturday"},{value:"sun",label:"Sunday"}],r=["mon","tue","wed","thu","fri"];function v(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="weekdays">Select Weekdays</button>
        <button type="button" data-action="clear">Clear</button>
      </div>
      <h3 id="controlled-days">Working days</h3>
      <ui-checkbox-group aria-labelledby="controlled-days" default-value="mon,tue">
        ${o.map(a=>`
              <label data-slot="label">
                <ui-checkbox value="${a.value}">
                  <ui-checkbox-indicator>
                    ${u(d,{"aria-hidden":"true"}).outerHTML}
                  </ui-checkbox-indicator>
                </ui-checkbox>
                ${a.label}
              </label>
            `).join("")}
      </ui-checkbox-group>
    </div>
  `);let l=e.querySelector("ui-checkbox-group");e.querySelector('[data-action="weekdays"]').addEventListener("click",()=>l.api.setValue(r)),e.querySelector('[data-action="clear"]').addEventListener("click",()=>l.api.setValue([])),l.addEventListener("valuechange",a=>{let{value:c,reason:i}=a.detail,s=o.filter(t=>c.includes(t.value)).map(t=>t.label);n(e,`${s.join(", ")||"No days"} (${i})`)})}export{v as mount};
