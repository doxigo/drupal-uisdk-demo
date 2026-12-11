function i(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Date (en-GB)</ui-field-label>
        <ui-date-input locale="en-GB" default-value="2026-11-02"></ui-date-input>
      </ui-field>
      <ui-field>
        <ui-field-label>Datum (de-DE)</ui-field-label>
        <ui-date-input locale="de-DE" default-value="2026-11-02"></ui-date-input>
      </ui-field>
      <ui-field>
        <ui-field-label>\u65E5\u4ED8 (ja-JP)</ui-field-label>
        <ui-date-input locale="ja-JP" default-value="2026-11-02"></ui-date-input>
      </ui-field>
    </div>
  `)}export{i as mount};
