var a=Array.from({length:50},(l,r)=>`v1.2.0-beta.${50-r}`);function e(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-scroll-area>
      <ui-scroll-area-viewport role="region" aria-label="Tags">
        <ui-scroll-area-content>
          <h3>Tags</h3>
          <ul>
            ${a.map(r=>`<li>${r}</li>`).join("")}
          </ul>
        </ui-scroll-area-content>
      </ui-scroll-area-viewport>
      <ui-scroll-area-scrollbar>
        <ui-scroll-area-thumb></ui-scroll-area-thumb>
      </ui-scroll-area-scrollbar>
    </ui-scroll-area>
  `)}export{e as mount};
