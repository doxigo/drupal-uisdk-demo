import{c as n}from"./chunks/chunk-3T5ZIO57.js";import"./chunks/chunk-KITQN7FH.js";import"./chunks/chunk-XQ5OPAMS.js";import"./chunks/chunk-HCBECTZ3.js";import"./chunks/chunk-AWMS2VAZ.js";import"./chunks/chunk-EY4UNVZD.js";import{a as r,k as o,l as c}from"./chunks/chunk-V4LHUZ3D.js";var u=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>')}`,s=[{value:"free",label:"Free",ratio:void 0},{value:"square",label:"Square",ratio:1},{value:"landscape",label:"4:3",ratio:4/3},{value:"wide",label:"16:9",ratio:16/9}],d=["nw","n","ne","e","se","s","sw","w"];function v(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="free">
          <ui-select-trigger>
            <button aria-label="Aspect ratio">
              <ui-select-value></ui-select-value>
              ${r(c,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content>
            ${s.map(e=>`
                  <ui-select-item value="${e.value}">
                    ${e.label}
                    <ui-select-item-indicator>${r(o,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
        <button type="button" data-variant="solid">Crop</button>
      </div>
      <ui-image-cropper aria-label="Photo" src="${u}" min-width="64" min-height="64">
        <ui-image-cropper-viewport>
          <ui-image-cropper-image><img alt="Mountains at sunset" /></ui-image-cropper-image>
          <ui-image-cropper-selection>
            <ui-image-cropper-grid></ui-image-cropper-grid>
          </ui-image-cropper-selection>
          ${d.map(e=>`<ui-image-cropper-handle position="${e}"></ui-image-cropper-handle>`).join("")}
        </ui-image-cropper-viewport>
      </ui-image-cropper>
      <div data-slot="image-cropper-result">
        <img alt="Your crop" hidden />
      </div>
    </div>
  `);let i=t.querySelector("ui-image-cropper"),a=t.querySelector('[data-slot="image-cropper-result"] > img');t.querySelector("ui-select").addEventListener("valuechange",e=>{let l=s.find(p=>p.value===e.detail.value)?.ratio;l?i.setAttribute("aspect-ratio",String(l)):i.removeAttribute("aspect-ratio")}),t.querySelector("[data-slot=controls] > button").addEventListener("click",async()=>{if(!i.crop)return;let e=await n(u,i.crop);a.src&&URL.revokeObjectURL(a.src),a.src=URL.createObjectURL(e),a.hidden=!1})}export{v as mount};
