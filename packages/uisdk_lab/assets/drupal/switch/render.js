import{U as a,a as n,ka as h}from"../chunks/chunk-V4LHUZ3D.js";function d(e){e.hasChildNodes()||(e.innerHTML=`
    <label data-slot="label">
      Dark mode
      <ui-switch>
        <ui-switch-thumb></ui-switch-thumb>
      </ui-switch>
    </label>
  `);let i=e.querySelector("ui-switch"),l=e.querySelector("ui-switch-thumb"),c=t=>l.replaceChildren(n(t?a:h,{"aria-hidden":"true"}));c(i.checked),i.addEventListener("checkedchange",t=>c(t.detail.value))}export{d as mount};
