import{a as s}from"../chunks/chunk-M6JXTHZX.js";var l=e=>e.map(Math.round).join(" / ");function r(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-layout="50,50">Split Evenly</button>
        <button type="button" data-layout="30,70">Reset</button>
      </div>
      <ui-resizable default-layout="30,70">
        <ui-resizable-panel min-size="20">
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
    </div>
  `);let i=e.querySelector("ui-resizable"),n=[30,70];i.addEventListener("layoutchange",a=>{let{value:t,reason:u}=a.detail;l(t)!==l(n)&&s(e,`${l(t)} (${u})`),n=t}),e.querySelectorAll("[data-layout]").forEach(a=>{a.addEventListener("click",()=>i.layout=a.dataset.layout.split(",").map(Number))})}export{r as mount};
