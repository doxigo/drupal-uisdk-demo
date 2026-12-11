var g=["announcements","design","design-reviews","engineering","general","launches","support"];function l(n,{signal:t}){return new Promise((i,a)=>{let r=setTimeout(()=>i(g.filter(e=>e.includes(n.toLowerCase())).map(e=>({value:e,label:e}))),600);t.addEventListener("abort",()=>{clearTimeout(r),a(t.reason)})})}function c(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type # to link a channel\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-status>Loading channels\u2026</ui-trigger-menu-status>
        <ui-trigger-menu-empty>No channels match \u201C<span></span>\u201D</ui-trigger-menu-empty>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `);let t=n.querySelector("ui-trigger-menu"),i=n.querySelector("ui-trigger-menu-status"),a=n.querySelector("ui-trigger-menu-empty span"),r=()=>{i.textContent="Loading channels\u2026"};t.triggers=[{char:"#",type:"channel",items:async(e,s)=>{let u=await l(e,s);return i.textContent=u.length?`${u.length} ${u.length===1?"channel":"channels"}`:"",u}}],t.addEventListener("openchange",e=>{e.detail.value&&r()}),t.addEventListener("querychange",e=>{a.textContent=e.detail.value,r()})}export{c as mount};
