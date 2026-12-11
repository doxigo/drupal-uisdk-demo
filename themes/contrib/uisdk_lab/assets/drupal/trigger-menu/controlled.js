import{a as i}from"../chunks/chunk-M6JXTHZX.js";var u=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}],s=[{value:"status",label:"status",arguments:[{name:"status",hint:"<status>",required:!0,items:["available","busy","away"]}]}];function o(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-trigger-menu shortcut="ctrl+j">
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ or /\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
    </ui-trigger-menu>
  `);let t=e.querySelector("ui-trigger-menu");t.triggers=[{char:"@",items:u},{char:"/",boundary:"start",items:s}],t.addEventListener("openchange",a=>{let{value:n,reason:l}=a.detail;i(e,`${n?"Opening":"Closing"} (${l})`)}),t.addEventListener("openchangecomplete",a=>i(e,a.detail.value?"Open":"Closed")),t.addEventListener("querychange",a=>{let{value:n,argument:l}=a.detail;i(e,`Query \u201C${n}\u201D${l?` for ${l}`:""}`)})}export{o as mount};
