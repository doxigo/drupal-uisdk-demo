import"../chunks/collapsible-871BqEzA.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[`7KQ2-M9XD`,`P4TR-8HZC`,`W3NB-6JUE`,`C5YF-2LSA`];function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Toggle</button>
      </div>
      <ui-collapsible data-variant="card">
        <ui-collapsible-trigger>
          <button type="button" aria-expanded="false">
            <span data-slot="stack">
              <span>Recovery codes</span>
              <span data-slot="hint">Each code signs you in once</span>
            </span>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-collapsible-trigger>
        <ui-collapsible-panel hidden>
          <div data-slot="stack">
            <ul>${r.map(e=>`<li>${e}</li>`).join(``)}</ul>
            <button type="button">Done</button>
          </div>
        </ui-collapsible-panel>
      </ui-collapsible>
    </div>
  `;let a=i.querySelector(`ui-collapsible`);i.querySelector(`[data-slot=controls] button`).addEventListener(`click`,()=>a.api.toggle()),i.querySelector(`ui-collapsible-panel button`).addEventListener(`click`,()=>a.api.close()),a.addEventListener(`openchange`,e=>{let{value:t,reason:r}=e.detail;n(i,`${t?`Opened`:`Closed`} (${r})`)})}export{i as mount};