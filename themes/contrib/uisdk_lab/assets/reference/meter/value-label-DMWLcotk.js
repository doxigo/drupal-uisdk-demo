import"../chunks/meter-C69hZCoa.js";function e(e){e.innerHTML=`
    <ui-meter value="750" max="1000">
      <ui-meter-label>API requests</ui-meter-label>
      <ui-meter-value>750 / 1,000</ui-meter-value>
      <ui-meter-track>
        <ui-meter-indicator></ui-meter-indicator>
      </ui-meter-track>
    </ui-meter>
  `;let t=e.querySelector(`ui-meter`);t.getValueLabel=(e,t)=>`${e} of ${t.max} requests, ${t.formatted}`}export{e as mount};