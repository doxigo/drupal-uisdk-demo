function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field name="bio">
      <ui-field-label>Bio</ui-field-label>
      <ui-textarea>
        <textarea maxlength="160">Product designer in Lisbon. I write about type and interfaces.</textarea>
      </ui-textarea>
      <ui-field-description>62 / 160 characters</ui-field-description>
    </ui-field>
  `);let i=e.querySelector("ui-field-description");e.querySelector("ui-textarea").addEventListener("valuechange",t=>{i.textContent=`${t.detail.value.length} / 160 characters`})}export{a as mount};
