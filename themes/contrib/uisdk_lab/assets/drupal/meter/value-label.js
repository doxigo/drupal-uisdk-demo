function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-meter value="750" max="1000">
      <ui-meter-label>API requests</ui-meter-label>
      <ui-meter-value>750 / 1,000</ui-meter-value>
      <ui-meter-track>
        <ui-meter-indicator></ui-meter-indicator>
      </ui-meter-track>
    </ui-meter>
  `);let r=e.querySelector("ui-meter");r.getValueLabel=(i,t)=>`${i} of ${t.max} requests, ${t.formatted}`}export{m as mount};
