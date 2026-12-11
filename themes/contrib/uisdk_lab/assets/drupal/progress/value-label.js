function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-progress value="3" max="12">
      <ui-progress-label>Copying files</ui-progress-label>
      <ui-progress-value>3 of 12</ui-progress-value>
      <ui-progress-track>
        <ui-progress-indicator></ui-progress-indicator>
      </ui-progress-track>
    </ui-progress>
  `);let s=e.querySelector("ui-progress");s.getValueLabel=(i,r)=>`${i} of ${r.max} files, ${r.formatted}`}export{a as mount};
