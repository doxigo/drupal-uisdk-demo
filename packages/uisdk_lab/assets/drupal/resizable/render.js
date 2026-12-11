function s(e){e.hasChildNodes()||(e.innerHTML=`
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
  `);let[a,l]=e.querySelectorAll("[data-slot=hint]");e.querySelector("ui-resizable").addEventListener("layoutchange",n=>{let[i,t]=n.detail.value;a.textContent=i===0?"Collapsed":`${Math.round(i)}%`,l.textContent=`${Math.round(t)}%`})}export{s as mount};
