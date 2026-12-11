import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{a as i,ja as a}from"../chunks/chunk-V4LHUZ3D.js";var u=i(a,{"aria-hidden":"true"}).outerHTML;function d(t){t.hasChildNodes()||(t.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Rate your stay</ui-field-label>
        <ui-rating name="stay" required>
          <template><ui-rating-item>${u}</ui-rating-item></template>
        </ui-rating>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Send Review</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `);let e=t.querySelector("form");e.addEventListener("submit",n=>{n.preventDefault(),r(t,`Submitted stay=${new FormData(e).get("stay")}`)})}export{d as mount};
