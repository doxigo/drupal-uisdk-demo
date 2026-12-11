import{J as i,a as o}from"../chunks/chunk-V4LHUZ3D.js";function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-toggle>
      <button aria-label="Favorite">
        <ui-toggle-icon>${o(i,{"aria-hidden":"true"}).outerHTML}</ui-toggle-icon>
      </button>
    </ui-toggle>
  `);let r=e.querySelector("ui-toggle"),l=e.querySelector("svg"),n=t=>l.setAttribute("fill",t?"currentColor":"none");n(r.pressed===!0),r.addEventListener("pressedchange",t=>n(t.detail.value))}export{a as mount};
