import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/progress-BbL1EDhW.js";var t=5;function n(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Upload Next</button>
        <button type="button">Reset</button>
      </div>
      <ui-progress>
        <ui-progress-label>Uploading photos</ui-progress-label>
        <ui-progress-value></ui-progress-value>
        <ui-progress-track>
          <ui-progress-indicator></ui-progress-indicator>
        </ui-progress-track>
      </ui-progress>
    </div>
  `;let r=n.querySelector(`ui-progress`),[i,a]=n.querySelectorAll(`button`),o=1,s=()=>{r.setAttribute(`value`,String(o/t*100)),i.setAttribute(`aria-disabled`,String(o>=t))};i.addEventListener(`click`,()=>{o>=t||(o++,s(),e(n,`Uploaded ${o} of ${t} photos`))}),a.addEventListener(`click`,()=>{o=0,s(),e(n,`Reset to 0 photos`)}),s()}export{n as mount};