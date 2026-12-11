var o=[{from:"Hollis Grant",subject:"Launch checklist for Thursday"},{from:"In\xE8s Moreau",subject:"Updated pricing page copy"},{from:"Kofi Mensah",subject:"Design review notes"},{from:"Wren Takahashi",subject:"Q4 roadmap draft"},{from:"Tomasz W\xF3jcik",subject:"Re: Staging deploy failed"},{from:"Hollis Grant",subject:"Invoices for October"},{from:"In\xE8s Moreau",subject:"Customer interview recordings"},{from:"Kofi Mensah",subject:"New icons for the dashboard"},{from:"Wren Takahashi",subject:"Offsite agenda"},{from:"Tomasz W\xF3jcik",subject:"Database migration plan"}];function r(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-scroll-area>
      <ui-scroll-area-viewport role="region" aria-label="Inbox">
        <ui-scroll-area-content>
          <ul>
            ${o.map(a=>`
                  <li>
                    ${a.from}
                    <span data-slot="hint">${a.subject}</span>
                  </li>`).join("")}
          </ul>
        </ui-scroll-area-content>
      </ui-scroll-area-viewport>
    </ui-scroll-area>
  `)}export{r as mount};
