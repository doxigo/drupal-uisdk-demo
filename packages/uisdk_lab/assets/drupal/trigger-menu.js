var i=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}];function t(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ to mention someone\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <div data-slot="visually-hidden">
        <ui-trigger-menu-status></ui-trigger-menu-status>
      </div>
      <ui-trigger-menu-content>
        <ui-trigger-menu-empty>No one found</ui-trigger-menu-empty>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `),e.querySelector("ui-trigger-menu").triggers=[{char:"@",type:"mention",items:i}]}export{t as mount};
