import{R as t,Y as n,a,b as o,e,ja as r}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"inbox",label:"Inbox",icon:t},{value:"starred",label:"Starred",icon:r},{value:"drafts",label:"Drafts",icon:n},{value:"archive",label:"Archive",icon:o},{value:"next",label:"Next page",icon:e}];function c(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-listbox default-value="inbox" aria-label="Mailbox">
      ${u.map(i=>`
            <ui-listbox-item value="${i.value}">
              <ui-listbox-item-icon${i.icon===e?" mirror":""}>${a(i.icon,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-icon>
              ${i.label}
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `)}export{c as mount};
