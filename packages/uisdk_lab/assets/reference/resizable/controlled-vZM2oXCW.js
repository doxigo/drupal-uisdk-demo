import"../chunks/resizable-BAlCBzav.js";import{log as e}from"../shared/log-DJU3a264.js";var t=e=>e.map(Math.round).join(` / `);function n(n){n.innerHTML=`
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
  `;let r=n.querySelector(`ui-resizable`),i=[30,70];r.addEventListener(`layoutchange`,r=>{let{value:a,reason:o}=r.detail;t(a)!==t(i)&&e(n,`${t(a)} (${o})`),i=a}),n.querySelectorAll(`[data-layout]`).forEach(e=>{e.addEventListener(`click`,()=>r.layout=e.dataset.layout.split(`,`).map(Number))})}export{n as mount};