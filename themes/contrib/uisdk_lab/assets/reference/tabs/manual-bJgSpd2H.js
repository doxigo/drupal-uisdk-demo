import"../chunks/tabs-BSA9NoU8.js";import"../chunks/field-hx8J33oV.js";import"../chunks/input-DcMxCt4y.js";function e(e){e.innerHTML=`
    <ui-tabs default-value="preview" activation="manual">
      <ui-tabs-list aria-label="Snippet">
        <ui-tabs-tab value="preview">
          <button type="button">Preview</button>
        </ui-tabs-tab>
        <ui-tabs-tab value="code">
          <button type="button">Code</button>
        </ui-tabs-tab>
      </ui-tabs-list>
      <ui-tabs-panel value="preview">Welcome back, Hollis. You have 3 unread messages.</ui-tabs-panel>
      <ui-tabs-panel value="code">
        <ui-field>
          <ui-field-label>Source</ui-field-label>
          <ui-input>
            <input value='&lt;Welcome name="Hollis" unread={3} /&gt;' />
          </ui-input>
        </ui-field>
      </ui-tabs-panel>
    </ui-tabs>
  `}export{e as mount};