var s=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}],l=["away","remind","search","status"],u=["announcements","design","design-reviews","engineering","general","launches","support"];function o(e,{signal:i}){return new Promise((n,r)=>{let t=setTimeout(()=>n(u.filter(a=>a.includes(e.toLowerCase()))),400);i.addEventListener("abort",()=>{clearTimeout(t),r(i.reason)})})}var g=[{char:"@",items:s},{char:"/",boundary:"start",items:l},{char:"#",items:o}];function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @, / or #\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
    </ui-trigger-menu>
  `),e.querySelector("ui-trigger-menu").triggers=g}export{m as mount};
