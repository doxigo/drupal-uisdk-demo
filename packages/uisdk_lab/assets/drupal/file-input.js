import{G as t,a as i,ta as u,wa as n}from"./chunks/chunk-V4LHUZ3D.js";function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-file-input multiple>
      <ui-file-input-dropzone>
        ${i(u,{"aria-hidden":"true"}).outerHTML}
        <p>Drag and drop files here</p>
        <p data-slot="hint">Or paste them from your clipboard.</p>
        <ui-file-input-trigger><button>Browse Files</button></ui-file-input-trigger>
      </ui-file-input-dropzone>
      <ui-file-input-list aria-label="Files">
        <template>
          <ui-file-input-item>
            ${i(t,{"aria-hidden":"true"}).outerHTML}
            <span data-file="name"></span>
            <span data-file="size" data-slot="hint"></span>
            <ui-file-input-item-remove><button type="button">${i(n,{"aria-hidden":"true"}).outerHTML}</button></ui-file-input-item-remove>
          </ui-file-input-item>
        </template>
      </ui-file-input-list>
    </ui-file-input>
  `)}export{a as mount};
