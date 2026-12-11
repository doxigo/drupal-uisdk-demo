import"../chunks/select-DUUxdskD.js";import"../chunks/image-cropper-CbBEPF4X.js";import{t as e}from"../chunks/crop-CDi25heR.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{t as r}from"../chunks/chevron-down-DEpoDgUF.js";var i=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22420%22%3E%3Crect%20width%3D%22640%22%20height%3D%22420%22%20fill%3D%22%23e5e5e5%22%2F%3E%3Ccircle%20cx%3D%22460%22%20cy%3D%22150%22%20r%3D%2256%22%20fill%3D%22%23fafafa%22%2F%3E%3Cpath%20d%3D%22M0%20280%20120%20170l110%20100%20120-130%20130%20125%2090-60%2070%2040v175H0z%22%20fill%3D%22%23a3a3a3%22%2F%3E%3Cpath%20d%3D%22M0%20330l160-80%20120%2070%20150-80%20210%2085v95H0z%22%20fill%3D%22%23525252%22%2F%3E%3Cpath%20d%3D%22M0%20380q160-35%20320-10t320-5v55H0z%22%20fill%3D%22%23262626%22%2F%3E%3C%2Fsvg%3E`,a=[{value:`free`,label:`Free`,ratio:void 0},{value:`square`,label:`Square`,ratio:1},{value:`landscape`,label:`4:3`,ratio:4/3},{value:`wide`,label:`16:9`,ratio:16/9}],o=[`nw`,`n`,`ne`,`e`,`se`,`s`,`sw`,`w`];function s(s){s.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="free">
          <ui-select-trigger>
            <button aria-label="Aspect ratio">
              <ui-select-value></ui-select-value>
              ${t(r,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content>
            ${a.map(e=>`
                  <ui-select-item value="${e.value}">
                    ${e.label}
                    <ui-select-item-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join(``)}
          </ui-select-content>
        </ui-select>
        <button type="button" data-variant="solid">Crop</button>
      </div>
      <ui-image-cropper aria-label="Photo" src="${i}" min-width="64" min-height="64">
        <ui-image-cropper-viewport>
          <ui-image-cropper-image><img alt="Mountains at sunset" /></ui-image-cropper-image>
          <ui-image-cropper-selection>
            <ui-image-cropper-grid></ui-image-cropper-grid>
          </ui-image-cropper-selection>
          ${o.map(e=>`<ui-image-cropper-handle position="${e}"></ui-image-cropper-handle>`).join(``)}
        </ui-image-cropper-viewport>
      </ui-image-cropper>
      <div data-slot="image-cropper-result">
        <img alt="Your crop" hidden />
      </div>
    </div>
  `;let c=s.querySelector(`ui-image-cropper`),l=s.querySelector(`[data-slot="image-cropper-result"] > img`);s.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{let t=a.find(t=>t.value===e.detail.value)?.ratio;t?c.setAttribute(`aspect-ratio`,String(t)):c.removeAttribute(`aspect-ratio`)}),s.querySelector(`[data-slot=controls] > button`).addEventListener(`click`,async()=>{if(!c.crop)return;let t=await e(i,c.crop);l.src&&URL.revokeObjectURL(l.src),l.src=URL.createObjectURL(t),l.hidden=!1})}export{s as mount};