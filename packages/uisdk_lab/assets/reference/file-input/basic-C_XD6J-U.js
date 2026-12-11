import{t as e}from"../chunks/file-input-BF-8S3BE.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/file-CvpVdIB5.js";import{t as r}from"../chunks/x-B0bUUmIE.js";function i(i){i.innerHTML=`
    <ui-file-input multiple>
      <ui-file-input-dropzone>
        ${t(e,{"aria-hidden":`true`}).outerHTML}
        <p>Drag and drop files here</p>
        <p data-slot="hint">Or paste them from your clipboard.</p>
        <ui-file-input-trigger><button>Browse Files</button></ui-file-input-trigger>
      </ui-file-input-dropzone>
      <ui-file-input-list aria-label="Files">
        <template>
          <ui-file-input-item>
            ${t(n,{"aria-hidden":`true`}).outerHTML}
            <span data-file="name"></span>
            <span data-file="size" data-slot="hint"></span>
            <ui-file-input-item-remove><button type="button">${t(r,{"aria-hidden":`true`}).outerHTML}</button></ui-file-input-item-remove>
          </ui-file-input-item>
        </template>
      </ui-file-input-list>
    </ui-file-input>
  `}export{i as mount};