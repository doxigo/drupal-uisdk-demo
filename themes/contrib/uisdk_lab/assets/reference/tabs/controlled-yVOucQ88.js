import"../chunks/tabs-BSA9NoU8.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Show Sent Mail</button>
      </div>
      <ui-tabs default-value="inbox">
        <ui-tabs-list aria-label="Mail">
          <ui-tabs-tab value="inbox">
            <button type="button">Inbox</button>
          </ui-tabs-tab>
          <ui-tabs-tab value="drafts">
            <button type="button">Drafts</button>
          </ui-tabs-tab>
          <ui-tabs-tab value="sent">
            <button type="button">Sent</button>
          </ui-tabs-tab>
          <ui-tabs-indicator></ui-tabs-indicator>
        </ui-tabs-list>
        <ui-tabs-panel value="inbox">3 unread messages from Hollis Grant and Inès Moreau.</ui-tabs-panel>
        <ui-tabs-panel value="drafts">2 drafts, the last one edited yesterday at 4:12 PM.</ui-tabs-panel>
        <ui-tabs-panel value="sent">12 messages sent this week, all delivered.</ui-tabs-panel>
      </ui-tabs>
    </div>
  `;let n=t.querySelector(`ui-tabs`);n.addEventListener(`valuechange`,n=>{let{value:r,reason:i}=n.detail;e(t,`value: ${r} (${i})`)}),t.querySelector(`[data-slot="controls"] button`).addEventListener(`click`,()=>n.api.select(`sent`))}export{t as mount};