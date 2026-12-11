import"../chunks/tabs-BSA9NoU8.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/archive-Cj6wh9Oi.js";import{t as n}from"../chunks/mail-D9Cjr4PF.js";import{t as r}from"../chunks/reply-E4SCrRXY.js";function i(i){i.innerHTML=`
    <ui-tabs default-value="inbox">
      <ui-tabs-list aria-label="Mail">
        <ui-tabs-tab value="inbox">
          <button type="button">
            <ui-tabs-tab-icon>${e(n,{"aria-hidden":`true`}).outerHTML}</ui-tabs-tab-icon>
            Inbox
          </button>
        </ui-tabs-tab>
        <ui-tabs-tab value="replies">
          <button type="button">
            <ui-tabs-tab-icon mirror>${e(r,{"aria-hidden":`true`}).outerHTML}</ui-tabs-tab-icon>
            Replies
          </button>
        </ui-tabs-tab>
        <ui-tabs-tab value="archive">
          <button type="button">
            <ui-tabs-tab-icon>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-tabs-tab-icon>
            Archive
          </button>
        </ui-tabs-tab>
      </ui-tabs-list>
      <ui-tabs-panel value="inbox">3 new messages from Inès Moreau and Kofi Mensah.</ui-tabs-panel>
      <ui-tabs-panel value="replies">Wren Takahashi replied to your message about the launch.</ui-tabs-panel>
      <ui-tabs-panel value="archive">Messages you archived stay here and in search.</ui-tabs-panel>
    </ui-tabs>
  `}export{i as mount};