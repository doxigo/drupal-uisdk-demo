import"../chunks/scroll-area-CnBbkZGn.js";import{log as e}from"../shared/log-DJU3a264.js";var t=Array.from({length:50},(e,t)=>`v1.2.0-beta.${50-t}`);function n(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="start">Back to Top</button>
        <button type="button" data-action="end">Jump to the End</button>
      </div>
      <ui-scroll-area>
        <ui-scroll-area-viewport role="region" aria-label="Tags">
          <ui-scroll-area-content>
            <h3>Tags</h3>
            <ul>
              ${t.map(e=>`<li>${e}</li>`).join(``)}
            </ul>
          </ui-scroll-area-content>
        </ui-scroll-area-viewport>
        <ui-scroll-area-scrollbar>
          <ui-scroll-area-thumb></ui-scroll-area-thumb>
        </ui-scroll-area-scrollbar>
      </ui-scroll-area>
    </div>
  `;let{api:r}=n.querySelector(`ui-scroll-area`),i=`start`;n.querySelector(`[data-action="start"]`).addEventListener(`click`,()=>{r.scrollToStart({behavior:`smooth`})}),n.querySelector(`[data-action="end"]`).addEventListener(`click`,()=>{r.scrollToEnd({behavior:`instant`})}),n.querySelector(`ui-scroll-area-viewport`).addEventListener(`scroll`,()=>{let t=r.isAtEnd()?`end`:r.isAtStart()?`start`:null;t&&t!==i&&e(n,`At the ${t}`),i=t})}export{n as mount};