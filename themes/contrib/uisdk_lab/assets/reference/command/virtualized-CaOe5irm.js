import"../chunks/command-7W_rGIe2.js";import{i as e}from"../chunks/autocomplete-core-vCCtnjF3.js";var t=Array.from({length:1e4},(e,t)=>({value:`command-${t+1}`,label:`Command ${t+1}`})),n=32;function r(n){return n.trim()?t.map(t=>({item:t,score:e(t.label,n)})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score).map(e=>e.item):t}function i(e){e.innerHTML=`
    <ui-command>
      <ui-command-input>
        <input aria-label="Search 10,000 commands" placeholder="Search 10,000 commands…" />
      </ui-command-input>
      <ui-command-list>
        <div aria-hidden="true"></div>
      </ui-command-list>
    </ui-command>
  `;let i=e.querySelector(`ui-command`),a=e.querySelector(`ui-command-list`),o=a.querySelector(`div`),s=t,c=/* @__PURE__ */ new Map,l=()=>{o.style.height=`${s.length*n}px`;let e=Math.max(0,Math.floor(a.scrollTop/n)-4),t=Math.min(s.length,Math.ceil((a.scrollTop+a.clientHeight)/n)+4),r=new Map(s.slice(e,t).map((t,n)=>[t.value,e+n]));for(let[e,t]of c)r.has(e)||(t.remove(),c.delete(e));for(let[e,t]of r){let r=c.get(e);if(r){r.setAttribute(`index`,String(t)),r.style.top=`${t*n}px`;continue}let i=s[t];a.insertAdjacentHTML(`beforeend`,`<ui-command-item value="${i.value}" label="${i.label}" index="${t}" style="top: ${t*n}px">${i.label}</ui-command-item>`),c.set(e,a.lastElementChild)}};l(),i.items=t,a.addEventListener(`scroll`,l),i.addEventListener(`querychange`,e=>{s=r(e.detail.value),l()}),i.addEventListener(`valuechange`,e=>{let{index:t}=e.detail;if(t<0)return;let r=t*n;r<a.scrollTop?a.scrollTop=r:r+n>a.scrollTop+a.clientHeight&&(a.scrollTop=r+n-a.clientHeight),l()})}export{i as mount};