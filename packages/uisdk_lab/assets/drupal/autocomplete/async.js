import{a as l}from"../chunks/chunk-KJFMLJ34.js";function c(e,{signal:o}){let u=["Amsterdam","Athens","Barcelona","Berlin","Boston","Brussels","Buenos Aires","Cairo","Chicago","Copenhagen","Dublin","Lisbon","London","Los Angeles","Madrid","Paris","Prague","Rome","Seoul","Tokyo"];return new Promise((n,i)=>{let a=setTimeout(()=>{let t=e.trim().toLowerCase();n(u.filter(s=>s.toLowerCase().startsWith(t)))},300);o.addEventListener("abort",()=>{clearTimeout(a),i(new DOMException("Aborted","AbortError"))})})}function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-autocomplete filter="false">
      <div data-slot="stack">
        <ui-autocomplete-label>City</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="e.g. Paris" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-status></ui-autocomplete-status>
        <ui-autocomplete-empty>No cities start with \u201C<span></span>\u201D.</ui-autocomplete-empty>
        <ui-autocomplete-list></ui-autocomplete-list>
      </ui-autocomplete-content>
      <template>
        <ui-autocomplete-item>
        </ui-autocomplete-item>
      </template>
    </ui-autocomplete>
  `);let o=e.querySelector("ui-autocomplete"),u=e.querySelector("ui-autocomplete-status"),n=e.querySelector("ui-autocomplete-empty span"),i=l(c,{debounce:200}),a=()=>{let{items:t,status:s}=i.getState();o.items=t,o.setAttribute("status",s),u.textContent=s==="loading"?"Searching\u2026":t.length?`${t.length} ${t.length===1?"city":"cities"}`:""};i.subscribe(a),a(),o.addEventListener("valuechange",t=>{n.textContent=t.detail.value,i.setQuery(t.detail.value)}),o.addEventListener("loadmore",()=>i.loadMore())}export{m as mount};
