import{a as l}from"../chunks/chunk-M6JXTHZX.js";function s(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-resizable>
      <ui-resizable-panel default-size="40" min-size="20">
        <h3>Files</h3>
        <ul>
          <li>page.tsx</li>
          <li>layout.tsx</li>
          <li>globals.css</li>
        </ul>
      </ui-resizable-panel>
      <ui-resizable-handle aria-label="Resize files"></ui-resizable-handle>
      <ui-resizable-panel min-size="20">
        <h3>page.tsx</h3>
        <span data-slot="hint">Saved just now</span>
      </ui-resizable-panel>
    </ui-resizable>
  `),e.querySelector("ui-resizable").addEventListener("layoutcommit",i=>{l(e,`Saved ${i.detail.value.map(Math.round).join(" / ")} (${i.detail.reason})`)})}export{s as mount};
