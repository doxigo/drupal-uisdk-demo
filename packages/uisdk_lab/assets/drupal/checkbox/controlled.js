import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{a,k as i}from"../chunks/chunk-V4LHUZ3D.js";function r(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Toggle</button>
      </div>
      <label data-slot="label">
        <ui-checkbox>
          <ui-checkbox-indicator>
            ${a(i,{"aria-hidden":"true"}).outerHTML}
          </ui-checkbox-indicator>
        </ui-checkbox>
        Email me about product updates
      </label>
    </div>
  `);let t=e.querySelector("ui-checkbox");e.querySelector("[data-slot=controls] button").addEventListener("click",()=>t.api.toggle()),t.addEventListener("checkedchange",d=>{let{value:c,reason:n}=d.detail;o(e,`${c==="indeterminate"?"Mixed":c?"Checked":"Unchecked"} (${n})`)})}export{r as mount};
