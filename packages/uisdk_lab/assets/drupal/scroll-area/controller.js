import{a as r}from"../chunks/chunk-M6JXTHZX.js";var o=Array.from({length:50},(t,a)=>`v1.2.0-beta.${50-a}`);function n(t){t.hasChildNodes()||(t.innerHTML=`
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
              ${o.map(e=>`<li>${e}</li>`).join("")}
            </ul>
          </ui-scroll-area-content>
        </ui-scroll-area-viewport>
        <ui-scroll-area-scrollbar>
          <ui-scroll-area-thumb></ui-scroll-area-thumb>
        </ui-scroll-area-scrollbar>
      </ui-scroll-area>
    </div>
  `);let{api:a}=t.querySelector("ui-scroll-area"),l="start";t.querySelector('[data-action="start"]').addEventListener("click",()=>{a.scrollToStart({behavior:"smooth"})}),t.querySelector('[data-action="end"]').addEventListener("click",()=>{a.scrollToEnd({behavior:"instant"})}),t.querySelector("ui-scroll-area-viewport").addEventListener("scroll",()=>{let e=a.isAtEnd()?"end":a.isAtStart()?"start":null;e&&e!==l&&r(t,`At the ${e}`),l=e})}export{n as mount};
