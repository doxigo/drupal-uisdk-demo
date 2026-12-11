import{t as e}from"../chunks/async-options-Bpn7RxN0.js";import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{t as r}from"../chunks/chevron-down-DEpoDgUF.js";var i=[{value:`ar`,label:`Argentina`},{value:`au`,label:`Australia`},{value:`at`,label:`Austria`},{value:`be`,label:`Belgium`},{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`cn`,label:`China`},{value:`dk`,label:`Denmark`},{value:`fi`,label:`Finland`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`gr`,label:`Greece`},{value:`in`,label:`India`},{value:`ie`,label:`Ireland`},{value:`it`,label:`Italy`},{value:`jp`,label:`Japan`},{value:`mx`,label:`Mexico`},{value:`nl`,label:`Netherlands`},{value:`no`,label:`Norway`},{value:`pt`,label:`Portugal`},{value:`es`,label:`Spain`},{value:`se`,label:`Sweden`},{value:`ch`,label:`Switzerland`}];function a(e,{signal:t,page:n}){return new Promise((r,a)=>{let o=setTimeout(()=>{let t=e.trim().toLowerCase(),a=i.filter(e=>e.label.toLowerCase().includes(t));r({items:a.slice(n*6,n*6+6),hasMore:a.length>n*6+6})},400);t.addEventListener(`abort`,()=>{clearTimeout(o),a(t.reason)})})}function o(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Country</ui-field-label>
      <ui-select filter="false" placeholder="Select a country">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${t(r,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-input>
            <input aria-label="Search countries" placeholder="Search countries…" />
          </ui-select-input>
          <ui-select-empty></ui-select-empty>
          <ui-select-list></ui-select-list>
          <ui-select-status></ui-select-status>
        </ui-select-content>
        <template>
          <ui-select-item>
            <ui-select-item-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
          </ui-select-item>
        </template>
      </ui-select>
    </ui-field>
  `;let o=i.querySelector(`ui-select`),s=i.querySelector(`ui-select-empty`),c=i.querySelector(`ui-select-status`),l=e(a,{immediate:!0}),u=``,d=()=>{let{items:e,status:t}=l.getState();o.items=e,o.setAttribute(`status`,t),s.textContent=t===`loading`?``:`No countries match “${u}”.`,c.textContent=t===`loading`?`Loading…`:t===`error`?`Couldn't load countries.`:`${e.length} shown`};l.subscribe(d),d(),o.addEventListener(`querychange`,e=>{u=e.detail.value,l.setQuery(u),d()}),o.addEventListener(`loadmore`,()=>l.loadMore())}export{o as mount};