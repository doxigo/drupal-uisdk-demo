import{a as l}from"../chunks/chunk-M6JXTHZX.js";function n(t){t.hasChildNodes()||(t.innerHTML=`
    <form data-slot="stack">
      <ui-field-set>
        <fieldset>
          <legend>Email notifications</legend>
          <label data-slot="label">
            Product updates
            <ui-switch name="updates">
              <ui-switch-thumb></ui-switch-thumb>
            </ui-switch>
          </label>
          <label data-slot="label">
            Security alerts
            <ui-switch name="security" default-checked>
              <ui-switch-thumb></ui-switch-thumb>
            </ui-switch>
          </label>
          <label data-slot="label">
            Weekly digest
            <ui-switch name="digest" value="weekly" default-checked>
              <ui-switch-thumb></ui-switch-thumb>
            </ui-switch>
          </label>
        </fieldset>
      </ui-field-set>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Save</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `);let e=t.querySelector("form");e.addEventListener("submit",a=>{a.preventDefault();let i=[...new FormData(e)].map(([s,u])=>`${s}=${u}`);l(t,i.length?`Submitted ${i.join("&")}`:"Submitted nothing")})}export{n as mount};
