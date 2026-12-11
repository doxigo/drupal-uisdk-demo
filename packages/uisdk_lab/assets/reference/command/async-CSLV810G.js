import"../chunks/command-7W_rGIe2.js";import{t as e}from"../chunks/async-options-Bpn7RxN0.js";function t(e,{signal:t}){let n=[`Fix login redirect`,`Dark mode flicker`,`Add billing page`,`Search is slow`,`Update dependencies`,`Crash on upload`,`Export to CSV`,`Keyboard shortcuts help`];return new Promise((r,i)=>{let a=setTimeout(()=>{let t=e.trim().toLowerCase();r(n.filter(e=>e.toLowerCase().includes(t)).map(e=>({value:e.toLowerCase().replaceAll(` `,`-`),label:e})))},400);t.addEventListener(`abort`,()=>{clearTimeout(a),i(new DOMException(`Aborted`,`AbortError`))})})}function n(n){n.innerHTML=`
    <ui-command filter="false">
      <ui-command-input>
        <input aria-label="Search issues" placeholder="Search issues…" />
      </ui-command-input>
      <ui-command-status></ui-command-status>
      <ui-command-empty>No issues match “<span></span>”.</ui-command-empty>
      <ui-command-list></ui-command-list>
      <template>
        <ui-command-item>
        </ui-command-item>
      </template>
    </ui-command>
  `;let r=n.querySelector(`ui-command`),i=n.querySelector(`ui-command-status`),a=n.querySelector(`ui-command-empty span`),o=e(t,{debounce:250,immediate:!0}),s=()=>{let{items:e,status:t}=o.getState();r.items=e,r.setAttribute(`status`,t),i.textContent=t===`loading`?`Searching…`:`${e.length} ${e.length===1?`issue`:`issues`}`};o.subscribe(s),s(),r.addEventListener(`querychange`,e=>{a.textContent=e.detail.value,o.setQuery(e.detail.value)}),r.addEventListener(`loadmore`,()=>o.loadMore())}export{n as mount};