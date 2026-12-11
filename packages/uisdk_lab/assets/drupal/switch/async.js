import{a as s}from"../chunks/chunk-M6JXTHZX.js";import{P as l,a as n}from"../chunks/chunk-V4LHUZ3D.js";var o=e=>new Promise(t=>setTimeout(t,800));function b(e){e.hasChildNodes()||(e.innerHTML=`
    <label data-slot="label">
      Automatic backups
      <ui-switch aria-busy="false">
        <ui-switch-thumb></ui-switch-thumb>
      </ui-switch>
    </label>
  `);let t=e.querySelector("ui-switch"),r=e.querySelector("ui-switch-thumb"),a=!1;t.addEventListener("checkedchange",u=>{let{value:i,reason:c,source:h}=u.detail;c==="imperative"&&h!=="agent"||(u.preventDefault(),!a&&(a=!0,t.setAttribute("aria-busy","true"),r.replaceChildren(n(l,{"data-slot":"spinner","aria-hidden":"true"})),s(e,"Saving\u2026"),o(i).then(()=>{a=!1,t.api.setChecked(i,{reason:"imperative"}),t.setAttribute("aria-busy","false"),r.replaceChildren(),s(e,`Saved: ${i?"on":"off"}`)})))})}export{b as mount};
