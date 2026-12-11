import{a as t,ja as i}from"../chunks/chunk-V4LHUZ3D.js";var u=t(i,{"aria-hidden":"true"}).outerHTML;function l(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-rating value="4.2" read-only>
      <template><ui-rating-item>${u}</ui-rating-item></template>
    </ui-rating>
  `);let a=e.querySelector("ui-rating");a.getValueLabel=(n,r)=>`Rated ${n} out of ${r}`}export{l as mount};
