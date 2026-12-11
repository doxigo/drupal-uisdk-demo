var i=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}];function l(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-trigger-menu auto-highlight="false" loop="false">
      <ui-field>
        <ui-field-label>Task</ui-field-label>
        <ui-trigger-menu-input>
          <input placeholder="Type @ to assign someone\u2026" />
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `),e.querySelector("ui-trigger-menu").triggers=[{char:"@",items:i}]}export{l as mount};
