import{R as i,a,aa as u,b as e}from"../chunks/chunk-V4LHUZ3D.js";function n(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-tabs default-value="inbox">
      <ui-tabs-list aria-label="Mail">
        <ui-tabs-tab value="inbox">
          <button type="button">
            <ui-tabs-tab-icon>${a(i,{"aria-hidden":"true"}).outerHTML}</ui-tabs-tab-icon>
            Inbox
          </button>
        </ui-tabs-tab>
        <ui-tabs-tab value="replies">
          <button type="button">
            <ui-tabs-tab-icon mirror>${a(u,{"aria-hidden":"true"}).outerHTML}</ui-tabs-tab-icon>
            Replies
          </button>
        </ui-tabs-tab>
        <ui-tabs-tab value="archive">
          <button type="button">
            <ui-tabs-tab-icon>${a(e,{"aria-hidden":"true"}).outerHTML}</ui-tabs-tab-icon>
            Archive
          </button>
        </ui-tabs-tab>
      </ui-tabs-list>
      <ui-tabs-panel value="inbox">3 new messages from In\xE8s Moreau and Kofi Mensah.</ui-tabs-panel>
      <ui-tabs-panel value="replies">Wren Takahashi replied to your message about the launch.</ui-tabs-panel>
      <ui-tabs-panel value="archive">Messages you archived stay here and in search.</ui-tabs-panel>
    </ui-tabs>
  `)}export{n as mount};
