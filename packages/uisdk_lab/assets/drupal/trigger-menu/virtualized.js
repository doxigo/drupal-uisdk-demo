var h=Array.from({length:1e4},(n,e)=>({value:`issue-${e+1}`,label:`Issue ${e+1}`}));function v(n,e,i,r){let t=Math.max(0,Math.floor(n/r)-4),c=Math.min(i,Math.ceil((n+e)/r)+4);return{start:t,end:c}}function p(n,e,i,r){let t=n*r;return t<e?t:t+r>e+i?t+r-i:e}var o=32,M=256;function L(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type # to link an issue\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <div>
          <ui-trigger-menu-list></ui-trigger-menu-list>
        </div>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `);let e=n.querySelector("ui-trigger-menu"),i=n.querySelector("ui-trigger-menu-content > div"),r=n.querySelector("ui-trigger-menu-list"),t=h,c=l=>{let s=l.trim().toLowerCase();t=s?h.filter(d=>d.label.toLowerCase().includes(s)):h},m=new Map,g=()=>{if(!t.length)return;r.style.height=`${t.length*o}px`;let{start:l,end:s}=v(i.scrollTop,M,t.length,o),d=new Map(t.slice(l,s).map((a,u)=>[a.value,l+u]));for(let[a,u]of d){let f=m.get(a);if(f){f.setAttribute("index",String(u)),f.style.top=`${u*o}px`;continue}let b=t[u];r.insertAdjacentHTML("beforeend",`<ui-trigger-menu-item value="${b.value}" label="${b.label}" index="${u}" style="top: ${u*o}px; height: ${o}px">${b.label}</ui-trigger-menu-item>`),m.set(a,r.lastElementChild)}for(let[a,u]of m)d.has(a)||(u.remove(),m.delete(a))};g(),e.triggers=[{char:"#",items:h}],i.addEventListener("scroll",g),e.addEventListener("querychange",l=>{c(l.detail.value),g()}),e.addEventListener("openchange",l=>{l.detail.value&&(c(e.api.getQuery()),g())}),e.addEventListener("highlight",l=>{let{index:s}=l.detail;s<0||(i.scrollTop=p(s,i.scrollTop,i.clientHeight,o),g())})}export{L as mount};
