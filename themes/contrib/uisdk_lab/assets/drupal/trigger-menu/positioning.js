var n=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}];function t(e){let i=`comment-${crypto.randomUUID()}`;e.hasChildNodes()||(e.innerHTML=`
    <ui-trigger-menu>
      <ui-field id="${i}">
        <ui-field-label>Comment</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ to mention someone\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content
        side="top"
        align="start"
        side-offset="8"
        align-offset="-5"
        collision-padding="16"
        anchor="#${i}"
        container="#${i}"
        keep-mounted
      >
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `),e.querySelector("ui-trigger-menu").triggers=[{char:"@",items:n}]}export{t as mount};
