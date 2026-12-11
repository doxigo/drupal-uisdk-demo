import{a as t}from"../chunks/chunk-M6JXTHZX.js";function r(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-popover>
      <ui-popover-trigger>
        <button>Edit Profile</button>
      </ui-popover-trigger>
      <ui-popover-content>
        <ui-popover-title>Edit profile</ui-popover-title>
        <ui-popover-description>Your name shows on your posts.</ui-popover-description>
        <form data-slot="stack">
          <ui-field>
            <ui-field-label>Name</ui-field-label>
            <ui-input>
              <input name="name" required value="Hollis Grant" />
            </ui-input>
          </ui-field>
          <div data-slot="row">
            <ui-popover-close>
              <button type="button">Cancel</button>
            </ui-popover-close>
            <button type="submit" data-variant="solid">Save</button>
          </div>
        </form>
      </ui-popover-content>
    </ui-popover>
  `);let i=e.querySelector("ui-popover");e.querySelector("form").addEventListener("submit",o=>{o.preventDefault(),t(e,`Saved ${new FormData(o.target).get("name")}`),i.open=!1})}export{r as mount};
