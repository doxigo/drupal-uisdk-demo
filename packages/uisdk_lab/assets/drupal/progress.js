function s(r){r.hasChildNodes()||(r.innerHTML=`
    <ui-progress value="60">
      <ui-progress-label>Exporting video</ui-progress-label>
      <ui-progress-value></ui-progress-value>
      <ui-progress-track>
        <ui-progress-indicator></ui-progress-indicator>
      </ui-progress-track>
    </ui-progress>
  `)}export{s as mount};
