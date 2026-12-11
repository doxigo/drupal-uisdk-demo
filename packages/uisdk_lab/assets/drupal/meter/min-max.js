function i(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-meter value="720" min="300" max="850">
      <ui-meter-label>Credit score</ui-meter-label>
      <ui-meter-value></ui-meter-value>
      <ui-meter-track>
        <ui-meter-indicator></ui-meter-indicator>
      </ui-meter-track>
    </ui-meter>
  `);let t=e.querySelector("ui-meter");t.format={style:"decimal"}}export{i as mount};
