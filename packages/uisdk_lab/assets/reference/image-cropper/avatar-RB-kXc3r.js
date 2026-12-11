import"../chunks/image-cropper-CbBEPF4X.js";import{t as e}from"../chunks/crop-CDi25heR.js";var t=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22420%22%3E%3Crect%20width%3D%22640%22%20height%3D%22420%22%20fill%3D%22%23e5e5e5%22%2F%3E%3Ccircle%20cx%3D%22460%22%20cy%3D%22150%22%20r%3D%2256%22%20fill%3D%22%23fafafa%22%2F%3E%3Cpath%20d%3D%22M0%20280%20120%20170l110%20100%20120-130%20130%20125%2090-60%2070%2040v175H0z%22%20fill%3D%22%23a3a3a3%22%2F%3E%3Cpath%20d%3D%22M0%20330l160-80%20120%2070%20150-80%20210%2085v95H0z%22%20fill%3D%22%23525252%22%2F%3E%3Cpath%20d%3D%22M0%20380q160-35%20320-10t320-5v55H0z%22%20fill%3D%22%23262626%22%2F%3E%3C%2Fsvg%3E`;function n(n){n.innerHTML=`
    <ui-image-cropper aria-label="Profile photo" src="${t}" mode="frame" aspect-ratio="1" shape="circle" max-zoom="4">
      <ui-image-cropper-viewport>
        <ui-image-cropper-image><img alt="Mountains at sunset" /></ui-image-cropper-image>
        <ui-image-cropper-selection></ui-image-cropper-selection>
      </ui-image-cropper-viewport>
      <div data-slot="row">
        <ui-image-cropper-zoom></ui-image-cropper-zoom>
        <ui-image-cropper-rotate>Rotate</ui-image-cropper-rotate>
      </div>
      <div data-slot="row">
        <button type="button">Save Avatar</button>
        <img data-slot="image-cropper-avatar" alt="Your new avatar" hidden />
      </div>
    </ui-image-cropper>
  `;let r=n.querySelector(`ui-image-cropper`),i=n.querySelector(`[data-slot="image-cropper-avatar"]`);n.querySelector(`[data-slot=row] > button`).addEventListener(`click`,async()=>{if(!r.crop)return;let n=await e(t,r.crop,{width:128,shape:`circle`});i.src&&URL.revokeObjectURL(i.src),i.src=URL.createObjectURL(n),i.hidden=!1})}export{n as mount};