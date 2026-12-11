import"../chunks/resizable-BAlCBzav.js";function e(e){e.innerHTML=`
    <ui-resizable>
      <ui-resizable-panel default-size="35" min-size="20" collapsible>
        <h3>Files</h3>
        <span data-slot="hint">35%</span>
      </ui-resizable-panel>
      <ui-resizable-handle aria-label="Resize files"></ui-resizable-handle>
      <ui-resizable-panel min-size="30">
        <h3>Editor</h3>
        <span data-slot="hint">65%</span>
      </ui-resizable-panel>
    </ui-resizable>
  `;let[t,n]=e.querySelectorAll(`[data-slot=hint]`);e.querySelector(`ui-resizable`).addEventListener(`layoutchange`,e=>{let[r,i]=e.detail.value;t.textContent=r===0?`Collapsed`:`${Math.round(r)}%`,n.textContent=`${Math.round(i)}%`})}export{e as mount};