import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";var e=Array.from({length:1e4},(e,t)=>({value:`issue-${t+1}`,label:`Issue ${t+1}`}));function t(e,t,n,r){return{start:Math.max(0,Math.floor(e/r)-4),end:Math.min(n,Math.ceil((e+t)/r)+4)}}function n(e,t,n,r){let i=e*r;return i<t?i:i+r>t+n?i+r-n:t}var r=32,i=256;function a(a){a.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type # to link an issue…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <div>
          <ui-trigger-menu-list></ui-trigger-menu-list>
        </div>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `;let o=a.querySelector(`ui-trigger-menu`),s=a.querySelector(`ui-trigger-menu-content > div`),c=a.querySelector(`ui-trigger-menu-list`),l=e,u=t=>{let n=t.trim().toLowerCase();l=n?e.filter(e=>e.label.toLowerCase().includes(n)):e},d=/* @__PURE__ */ new Map,f=()=>{if(!l.length)return;c.style.height=`${l.length*r}px`;let{start:e,end:n}=t(s.scrollTop,i,l.length,r),a=new Map(l.slice(e,n).map((t,n)=>[t.value,e+n]));for(let[e,t]of a){let n=d.get(e);if(n){n.setAttribute(`index`,String(t)),n.style.top=`${t*r}px`;continue}let i=l[t];c.insertAdjacentHTML(`beforeend`,`<ui-trigger-menu-item value="${i.value}" label="${i.label}" index="${t}" style="top: ${t*r}px; height: ${r}px">${i.label}</ui-trigger-menu-item>`),d.set(e,c.lastElementChild)}for(let[e,t]of d)a.has(e)||(t.remove(),d.delete(e))};f(),o.triggers=[{char:`#`,items:e}],s.addEventListener(`scroll`,f),o.addEventListener(`querychange`,e=>{u(e.detail.value),f()}),o.addEventListener(`openchange`,e=>{e.detail.value&&(u(o.api.getQuery()),f())}),o.addEventListener(`highlight`,e=>{let{index:t}=e.detail;t<0||(s.scrollTop=n(t,s.scrollTop,s.clientHeight,r),f())})}export{a as mount};