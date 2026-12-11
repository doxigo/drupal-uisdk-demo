import"../chunks/image-cropper-CbBEPF4X.js";var e=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22420%22%3E%3Crect%20width%3D%22640%22%20height%3D%22420%22%20fill%3D%22%23e5e5e5%22%2F%3E%3Ccircle%20cx%3D%22460%22%20cy%3D%22150%22%20r%3D%2256%22%20fill%3D%22%23fafafa%22%2F%3E%3Cpath%20d%3D%22M0%20280%20120%20170l110%20100%20120-130%20130%20125%2090-60%2070%2040v175H0z%22%20fill%3D%22%23a3a3a3%22%2F%3E%3Cpath%20d%3D%22M0%20330l160-80%20120%2070%20150-80%20210%2085v95H0z%22%20fill%3D%22%23525252%22%2F%3E%3Cpath%20d%3D%22M0%20380q160-35%20320-10t320-5v55H0z%22%20fill%3D%22%23262626%22%2F%3E%3C%2Fsvg%3E`,t=[{label:`Free`,value:``},{label:`Square`,value:`1`},{label:`Wide`,value:`1.7777777777777777`}],n=[`nw`,`n`,`ne`,`e`,`se`,`s`,`sw`,`w`];function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${t.map(e=>`<button type="button" aria-pressed="${e.value===``}" data-ratio="${e.value}">${e.label}</button>`).join(``)}
      </div>
      <ui-image-cropper aria-label="Photo" src="${e}" min-width="64" min-height="64">
        <ui-image-cropper-viewport>
          <ui-image-cropper-image><img alt="Mountains at sunset" /></ui-image-cropper-image>
          <ui-image-cropper-selection>
            <ui-image-cropper-grid></ui-image-cropper-grid>
          </ui-image-cropper-selection>
          ${n.map(e=>`<ui-image-cropper-handle position="${e}"></ui-image-cropper-handle>`).join(``)}
        </ui-image-cropper-viewport>
        <div data-slot="row">
          <ui-image-cropper-flip>Flip</ui-image-cropper-flip>
          <ui-image-cropper-flip direction="vertical">Flip Vertically</ui-image-cropper-flip>
        </div>
      </ui-image-cropper>
    </div>
  `;let i=r.querySelector(`ui-image-cropper`),a=r.querySelectorAll(`[data-ratio]`);for(let e of a)e.addEventListener(`click`,()=>{for(let t of a)t.setAttribute(`aria-pressed`,String(t===e));e.dataset.ratio?i.setAttribute(`aspect-ratio`,e.dataset.ratio):i.removeAttribute(`aspect-ratio`)})}export{r as mount};