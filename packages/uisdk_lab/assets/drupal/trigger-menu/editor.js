var{createTriggerMenuController:l,textFieldAdapter:i}=await import(new URL(document.querySelector(".lab-main").dataset.sdkBase+"trigger-menu.js",location.href));var r=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}];function u(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Notes</ui-field-label>
        <textarea placeholder="Type @ to mention someone\u2026"></textarea>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `);let t=e.querySelector("ui-trigger-menu");t.editor=i(e.querySelector("textarea")),t.triggers=[{char:"@",items:r}]}export{u as mount};
