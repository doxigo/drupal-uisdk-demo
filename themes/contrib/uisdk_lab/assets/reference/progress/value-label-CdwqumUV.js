import"../chunks/progress-BbL1EDhW.js";function e(e){e.innerHTML=`
    <ui-progress value="3" max="12">
      <ui-progress-label>Copying files</ui-progress-label>
      <ui-progress-value>3 of 12</ui-progress-value>
      <ui-progress-track>
        <ui-progress-indicator></ui-progress-indicator>
      </ui-progress-track>
    </ui-progress>
  `;let t=e.querySelector(`ui-progress`);t.getValueLabel=(e,t)=>`${e} of ${t.max} files, ${t.formatted}`}export{e as mount};