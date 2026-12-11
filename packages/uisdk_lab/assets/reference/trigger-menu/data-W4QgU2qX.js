import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";var e=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`}],t=[`away`,`remind`,`search`,`status`],n=[`announcements`,`design`,`design-reviews`,`engineering`,`general`,`launches`,`support`];function r(e,{signal:t}){return new Promise((r,i)=>{let a=setTimeout(()=>r(n.filter(t=>t.includes(e.toLowerCase()))),400);t.addEventListener(`abort`,()=>{clearTimeout(a),i(t.reason)})})}var i=[{char:`@`,items:e},{char:`/`,boundary:`start`,items:t},{char:`#`,items:r}];function a(e){e.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @, / or #…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
    </ui-trigger-menu>
  `,e.querySelector(`ui-trigger-menu`).triggers=i}export{a as mount};