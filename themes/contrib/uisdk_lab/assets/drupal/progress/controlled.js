import{a as r}from"../chunks/chunk-M6JXTHZX.js";var s=5;function a(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Upload Next</button>
        <button type="button">Reset</button>
      </div>
      <ui-progress>
        <ui-progress-label>Uploading photos</ui-progress-label>
        <ui-progress-value></ui-progress-value>
        <ui-progress-track>
          <ui-progress-indicator></ui-progress-indicator>
        </ui-progress-track>
      </ui-progress>
    </div>
  `);let n=t.querySelector("ui-progress"),[i,u]=t.querySelectorAll("button"),e=1,o=()=>{n.setAttribute("value",String(e/s*100)),i.setAttribute("aria-disabled",String(e>=s))};i.addEventListener("click",()=>{e>=s||(e++,o(),r(t,`Uploaded ${e} of ${s} photos`))}),u.addEventListener("click",()=>{e=0,o(),r(t,"Reset to 0 photos")}),o()}export{a as mount};
