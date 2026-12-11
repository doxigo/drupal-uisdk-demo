import{a as i,wa as t}from"./chunks/chunk-V4LHUZ3D.js";var n=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}];function l(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Message</ui-field-label>
      <ui-token-input>
        <ui-token-input-editor placeholder="Type @ to mention someone\u2026"></ui-token-input-editor>
        <template>
          <ui-token-input-token>
            <span data-token-label></span>
            <ui-token-input-token-remove>${i(t,{"aria-hidden":"true"}).outerHTML}</ui-token-input-token-remove>
          </ui-token-input-token>
        </template>
        <ui-trigger-menu>
          <ui-trigger-menu-content>
            <ui-trigger-menu-list></ui-trigger-menu-list>
          </ui-trigger-menu-content>
        </ui-trigger-menu>
      </ui-token-input>
    </ui-field>
  `),e.querySelector("ui-trigger-menu").triggers=[{char:"@",type:"mention",items:n}]}export{l as mount};
