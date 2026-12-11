import{a as i}from"../chunks/chunk-M6JXTHZX.js";function d(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Toggle</button>
      </div>
      <label data-slot="label">
        Wi-Fi
        <ui-switch default-checked>
          <ui-switch-thumb></ui-switch-thumb>
        </ui-switch>
      </label>
    </div>
  `);let e=t.querySelector("ui-switch");t.querySelector("button").addEventListener("click",()=>e.api.toggle()),e.addEventListener("checkedchange",l=>{let{value:n,reason:a}=l.detail;i(t,`${n?"On":"Off"} (${a})`)})}export{d as mount};
