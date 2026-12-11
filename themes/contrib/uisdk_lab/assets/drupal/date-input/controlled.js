import{a as i}from"../chunks/chunk-M6JXTHZX.js";function a(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Clear</button>
      </div>
      <ui-field>
        <ui-field-label>Due date</ui-field-label>
        <ui-date-input default-value="2026-11-02"></ui-date-input>
      </ui-field>
    </div>
  `);let t=e.querySelector("ui-date-input");t.addEventListener("valuechange",u=>{i(e,`Due date ${u.detail.value??"empty"}`)}),e.querySelector("button").addEventListener("click",()=>{t.value=null})}export{a as mount};
