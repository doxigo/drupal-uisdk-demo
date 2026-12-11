import"../chunks/field-hx8J33oV.js";import"../chunks/popover-DJ9z5V6-.js";import"../chunks/input-DcMxCt4y.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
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
  `;let n=t.querySelector(`ui-popover`);t.querySelector(`form`).addEventListener(`submit`,r=>{r.preventDefault(),e(t,`Saved ${new FormData(r.target).get(`name`)}`),n.open=!1})}export{t as mount};