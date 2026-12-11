var o=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>')}`,p=[{label:"Free",value:""},{label:"Square",value:"1"},{label:"Wide",value:String(16/9)}],l=["nw","n","ne","e","se","s","sw","w"];function c(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${p.map(e=>`<button type="button" aria-pressed="${e.value===""}" data-ratio="${e.value}">${e.label}</button>`).join("")}
      </div>
      <ui-image-cropper aria-label="Photo" src="${o}" min-width="64" min-height="64">
        <ui-image-cropper-viewport>
          <ui-image-cropper-image><img alt="Mountains at sunset" /></ui-image-cropper-image>
          <ui-image-cropper-selection>
            <ui-image-cropper-grid></ui-image-cropper-grid>
          </ui-image-cropper-selection>
          ${l.map(e=>`<ui-image-cropper-handle position="${e}"></ui-image-cropper-handle>`).join("")}
        </ui-image-cropper-viewport>
        <div data-slot="row">
          <ui-image-cropper-flip>Flip</ui-image-cropper-flip>
          <ui-image-cropper-flip direction="vertical">Flip Vertically</ui-image-cropper-flip>
        </div>
      </ui-image-cropper>
    </div>
  `);let t=i.querySelector("ui-image-cropper"),a=i.querySelectorAll("[data-ratio]");for(let e of a)e.addEventListener("click",()=>{for(let r of a)r.setAttribute("aria-pressed",String(r===e));e.dataset.ratio?t.setAttribute("aspect-ratio",e.dataset.ratio):t.removeAttribute("aspect-ratio")})}export{c as mount};
