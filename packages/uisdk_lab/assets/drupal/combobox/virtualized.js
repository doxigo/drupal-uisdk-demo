import{a as g,l as f}from"../chunks/chunk-V4LHUZ3D.js";var d=Array.from({length:1e4},(o,e)=>({value:`item-${e+1}`,label:`Item ${e+1}`}));function p(o,e,n,i){let t=Math.max(0,Math.floor(o/i)-4),x=Math.min(n,Math.ceil((o+e)/i)+4);return{start:t,end:x}}function M(o,e,n,i){let t=o*i;return t<e?t:t+i>e+n?t+i-n:e}var u=32,L=288;function E(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Item</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search 10,000 items\u2026" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show items">${g(f,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No items found.</ui-combobox-empty>
        <div>
          <ui-combobox-list></ui-combobox-list>
        </div>
      </ui-combobox-content>
    </ui-combobox>
  `);let e=o.querySelector("ui-combobox"),n=o.querySelector("ui-combobox-content > div"),i=o.querySelector("ui-combobox-list"),t=d,x=r=>{let l=r.trim().toLowerCase();t=l?d.filter(m=>m.label.toLowerCase().includes(l)):d},b=new Map,a=()=>{i.style.height=`${t.length*u}px`;let{start:r,end:l}=p(n.scrollTop,L,t.length,u),m=new Map(t.slice(r,l).map((c,s)=>[c.value,r+s]));for(let[c,s]of b)m.has(c)||(s.remove(),b.delete(c));for(let[c,s]of m){let h=b.get(c);if(h){h.setAttribute("index",String(s)),h.style.top=`${s*u}px`;continue}let v=t[s];i.insertAdjacentHTML("beforeend",`<ui-combobox-item value="${v.value}" label="${v.label}" index="${s}" style="top: ${s*u}px; height: ${u}px">${v.label}</ui-combobox-item>`),b.set(c,i.lastElementChild)}};a(),e.items=d,n.addEventListener("scroll",a),e.addEventListener("querychange",r=>{let{value:l,reason:m}=r.detail;x(m==="input-change"?l:""),a()}),e.addEventListener("highlight",r=>{let{index:l}=r.detail;l<0||(n.scrollTop=M(l,n.scrollTop,n.clientHeight,u),a())})}export{E as mount};
