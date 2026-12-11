import{t as e}from"../chunks/async-options-Bpn7RxN0.js";import"../chunks/autocomplete-DGBXL9N3.js";function t(e,{signal:t}){let n=[`Amsterdam`,`Athens`,`Barcelona`,`Berlin`,`Boston`,`Brussels`,`Buenos Aires`,`Cairo`,`Chicago`,`Copenhagen`,`Dublin`,`Lisbon`,`London`,`Los Angeles`,`Madrid`,`Paris`,`Prague`,`Rome`,`Seoul`,`Tokyo`];return new Promise((r,i)=>{let a=setTimeout(()=>{let t=e.trim().toLowerCase();r(n.filter(e=>e.toLowerCase().startsWith(t)))},300);t.addEventListener(`abort`,()=>{clearTimeout(a),i(new DOMException(`Aborted`,`AbortError`))})})}function n(n){n.innerHTML=`
    <ui-autocomplete filter="false">
      <div data-slot="stack">
        <ui-autocomplete-label>City</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="e.g. Paris" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-status></ui-autocomplete-status>
        <ui-autocomplete-empty>No cities start with “<span></span>”.</ui-autocomplete-empty>
        <ui-autocomplete-list></ui-autocomplete-list>
      </ui-autocomplete-content>
      <template>
        <ui-autocomplete-item>
        </ui-autocomplete-item>
      </template>
    </ui-autocomplete>
  `;let r=n.querySelector(`ui-autocomplete`),i=n.querySelector(`ui-autocomplete-status`),a=n.querySelector(`ui-autocomplete-empty span`),o=e(t,{debounce:200}),s=()=>{let{items:e,status:t}=o.getState();r.items=e,r.setAttribute(`status`,t),i.textContent=t===`loading`?`Searching…`:e.length?`${e.length} ${e.length===1?`city`:`cities`}`:``};o.subscribe(s),s(),r.addEventListener(`valuechange`,e=>{a.textContent=e.detail.value,o.setQuery(e.detail.value)}),r.addEventListener(`loadmore`,()=>o.loadMore())}export{n as mount};