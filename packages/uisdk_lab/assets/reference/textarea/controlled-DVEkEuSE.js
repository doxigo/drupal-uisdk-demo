import"../chunks/field-hx8J33oV.js";import"../chunks/textarea-BrDihSkd.js";function e(e){e.innerHTML=`
    <ui-field name="bio">
      <ui-field-label>Bio</ui-field-label>
      <ui-textarea>
        <textarea maxlength="160">Product designer in Lisbon. I write about type and interfaces.</textarea>
      </ui-textarea>
      <ui-field-description>62 / 160 characters</ui-field-description>
    </ui-field>
  `;let t=e.querySelector(`ui-field-description`);e.querySelector(`ui-textarea`).addEventListener(`valuechange`,e=>{t.textContent=`${e.detail.value.length} / 160 characters`})}export{e as mount};