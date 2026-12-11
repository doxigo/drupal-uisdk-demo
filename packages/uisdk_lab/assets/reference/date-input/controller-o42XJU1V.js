import"../chunks/field-hx8J33oV.js";import"../chunks/date-input-DB8396yX.js";function e(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="christmas">Christmas</button>
        <button type="button" data-action="year">Edit Year</button>
        <button type="button" data-action="clear">Clear</button>
      </div>
      <ui-field>
        <ui-field-label>Publish on</ui-field-label>
        <ui-date-input></ui-date-input>
      </ui-field>
    </div>
  `;let t=e.querySelector(`ui-date-input`).api,n={christmas:()=>t.setValue(`2026-12-25`),year:()=>t.focus(`year`),clear:()=>t.clear()};e.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>n[e.dataset.action]())})}export{e as mount};