import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";var e=[`announcements`,`design`,`design-reviews`,`engineering`,`general`,`launches`,`support`];function t(t,{signal:n}){return new Promise((r,i)=>{let a=setTimeout(()=>r(e.filter(e=>e.includes(t.toLowerCase())).map(e=>({value:e,label:e}))),600);n.addEventListener(`abort`,()=>{clearTimeout(a),i(n.reason)})})}function n(e){e.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type # to link a channel…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-status>Loading channels…</ui-trigger-menu-status>
        <ui-trigger-menu-empty>No channels match “<span></span>”</ui-trigger-menu-empty>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `;let n=e.querySelector(`ui-trigger-menu`),r=e.querySelector(`ui-trigger-menu-status`),i=e.querySelector(`ui-trigger-menu-empty span`),a=()=>{r.textContent=`Loading channels…`};n.triggers=[{char:`#`,type:`channel`,items:async(e,n)=>{let i=await t(e,n);return r.textContent=i.length?`${i.length} ${i.length===1?`channel`:`channels`}`:``,i}}],n.addEventListener(`openchange`,e=>{e.detail.value&&a()}),n.addEventListener(`querychange`,e=>{i.textContent=e.detail.value,a()})}export{n as mount};