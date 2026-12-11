function i(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field name="notes">
      <ui-field-label>Notes</ui-field-label>
      <ui-textarea auto-resize>
        <textarea placeholder="Add notes for the delivery driver\u2026"></textarea>
      </ui-textarea>
      <ui-field-description>Your driver sees these notes.</ui-field-description>
    </ui-field>
  `)}export{i as mount};
