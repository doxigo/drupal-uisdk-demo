import{a as r}from"../chunks/chunk-KJFMLJ34.js";function u(t,{signal:a}){let o=["Fix login redirect","Dark mode flicker","Add billing page","Search is slow","Update dependencies","Crash on upload","Export to CSV","Keyboard shortcuts help"];return new Promise((m,n)=>{let i=setTimeout(()=>{let e=t.trim().toLowerCase();m(o.filter(s=>s.toLowerCase().includes(e)).map(s=>({value:s.toLowerCase().replaceAll(" ","-"),label:s})))},400);a.addEventListener("abort",()=>{clearTimeout(i),n(new DOMException("Aborted","AbortError"))})})}function l(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-command filter="false">
      <ui-command-input>
        <input aria-label="Search issues" placeholder="Search issues\u2026" />
      </ui-command-input>
      <ui-command-status></ui-command-status>
      <ui-command-empty>No issues match \u201C<span></span>\u201D.</ui-command-empty>
      <ui-command-list></ui-command-list>
      <template>
        <ui-command-item>
        </ui-command-item>
      </template>
    </ui-command>
  `);let a=t.querySelector("ui-command"),o=t.querySelector("ui-command-status"),m=t.querySelector("ui-command-empty span"),n=r(u,{debounce:250,immediate:!0}),i=()=>{let{items:e,status:s}=n.getState();a.items=e,a.setAttribute("status",s),o.textContent=s==="loading"?"Searching\u2026":`${e.length} ${e.length===1?"issue":"issues"}`};n.subscribe(i),i(),a.addEventListener("querychange",e=>{m.textContent=e.detail.value,n.setQuery(e.detail.value)}),a.addEventListener("loadmore",()=>n.loadMore())}export{l as mount};
