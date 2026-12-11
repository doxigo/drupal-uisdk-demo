import{a as e}from"../chunks/chunk-M6JXTHZX.js";function r(i){i.hasChildNodes()||(i.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <div data-slot="row">
          <div data-slot="stack">
            <ui-field-label>Two-factor authentication</ui-field-label>
            <ui-field-description>Required for admins of this workspace.</ui-field-description>
          </div>
          <ui-switch name="two-factor" required>
            <ui-switch-thumb></ui-switch-thumb>
          </ui-switch>
        </div>
        <ui-field-error match="valueMissing">Turn this on to continue.</ui-field-error>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Continue</button>
      </div>
    </form>
  `);let t=i.querySelector("form");t.addEventListener("submit",o=>{o.preventDefault(),e(i,`Submitted two-factor=${new FormData(t).get("two-factor")}`)})}export{r as mount};
