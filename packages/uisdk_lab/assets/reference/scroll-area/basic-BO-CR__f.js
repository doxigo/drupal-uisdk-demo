import"../chunks/scroll-area-CnBbkZGn.js";var e=Array.from({length:50},(e,t)=>`v1.2.0-beta.${50-t}`);function t(t){t.innerHTML=`
    <ui-scroll-area>
      <ui-scroll-area-viewport role="region" aria-label="Tags">
        <ui-scroll-area-content>
          <h3>Tags</h3>
          <ul>
            ${e.map(e=>`<li>${e}</li>`).join(``)}
          </ul>
        </ui-scroll-area-content>
      </ui-scroll-area-viewport>
      <ui-scroll-area-scrollbar>
        <ui-scroll-area-thumb></ui-scroll-area-thumb>
      </ui-scroll-area-scrollbar>
    </ui-scroll-area>
  `}export{t as mount};