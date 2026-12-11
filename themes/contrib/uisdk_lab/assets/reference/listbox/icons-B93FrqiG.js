import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/archive-Cj6wh9Oi.js";import{t as n}from"../chunks/arrow-right-BhN7HviK.js";import{t as r}from"../chunks/mail-D9Cjr4PF.js";import{t as i}from"../chunks/pencil-omwDPJMA.js";import{t as a}from"../chunks/star-Dp0RqaYR.js";var o=[{value:`inbox`,label:`Inbox`,icon:r},{value:`starred`,label:`Starred`,icon:a},{value:`drafts`,label:`Drafts`,icon:i},{value:`archive`,label:`Archive`,icon:t},{value:`next`,label:`Next page`,icon:n}];function s(t){t.innerHTML=`
    <ui-listbox default-value="inbox" aria-label="Mailbox">
      ${o.map(t=>`
            <ui-listbox-item value="${t.value}">
              <ui-listbox-item-icon${t.icon===n?` mirror`:``}>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-icon>
              ${t.label}
            </ui-listbox-item>`).join(``)}
    </ui-listbox>
  `}export{s as mount};