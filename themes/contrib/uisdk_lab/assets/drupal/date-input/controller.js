function n(t){t.hasChildNodes()||(t.innerHTML=`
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
  `);let a=t.querySelector("ui-date-input").api,i={christmas:()=>a.setValue("2026-12-25"),year:()=>a.focus("year"),clear:()=>a.clear()};t.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",()=>i[e.dataset.action]())})}export{n as mount};
