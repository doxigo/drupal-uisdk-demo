import{a as l}from"../chunks/chunk-M6JXTHZX.js";var u=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}];function s(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Mention</button>
        <button type="button">Insert Date</button>
      </div>
      <ui-trigger-menu>
        <ui-field>
          <ui-field-label>Message</ui-field-label>
          <ui-trigger-menu-input>
            <textarea placeholder="Write a message\u2026"></textarea>
          </ui-trigger-menu-input>
        </ui-field>
        <ui-trigger-menu-content>
          <ui-trigger-menu-list></ui-trigger-menu-list>
        </ui-trigger-menu-content>
      </ui-trigger-menu>
    </div>
  `);let n=e.querySelector("ui-trigger-menu"),i=n.api;n.triggers=[{char:"@",items:u}];let[a,r]=e.querySelectorAll("button");e.querySelector("[data-slot=controls]").addEventListener("mousedown",t=>t.preventDefault()),a.addEventListener("click",async()=>{let t=await i.open({trigger:"@"});l(e,`Closed (${t.reason})`)}),r.addEventListener("click",()=>i.insert(new Date().toLocaleDateString("en-US",{month:"long",day:"numeric"})))}export{s as mount};
