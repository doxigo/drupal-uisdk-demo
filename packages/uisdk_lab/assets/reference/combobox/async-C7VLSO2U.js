import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/async-options-Bpn7RxN0.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{t as r}from"../chunks/chevron-down-DEpoDgUF.js";var i=[`The Shawshank Redemption`,`The Godfather`,`The Dark Knight`,`Pulp Fiction`,`Schindler's List`,`The Lord of the Rings`,`Fight Club`,`Forrest Gump`,`Inception`,`The Matrix`,`Goodfellas`,`Interstellar`,`Parasite`,`Spirited Away`,`Whiplash`,`The Prestige`,`The Departed`,`Gladiator`,`Alien`,`Casablanca`,`Amélie`,`Arrival`];function a(e,{signal:t}){return new Promise((n,r)=>{let a=setTimeout(()=>{let t=e.trim().toLowerCase();n(i.filter(e=>e.toLowerCase().includes(t)).map(e=>({value:e.toLowerCase().replace(/\W+/g,`-`),label:e})))},500);t.addEventListener(`abort`,()=>{clearTimeout(a),r(t.reason)})})}function o(i){i.innerHTML=`
    <ui-combobox filter="false" default-query="the">
      <div data-slot="stack">
        <ui-combobox-label>Movie</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search movies…" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show movies">${t(r,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-status></ui-combobox-status>
        <ui-combobox-empty>No movies match “<span>the</span>”.</ui-combobox-empty>
        <ui-combobox-list></ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-item>
          <ui-combobox-item-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
        </ui-combobox-item>
      </template>
    </ui-combobox>
  `;let o=i.querySelector(`ui-combobox`),s=i.querySelector(`ui-combobox-status`),c=i.querySelector(`ui-combobox-empty span`),l=e(a,{debounce:300,query:`the`,immediate:!0}),u=()=>{let{items:e,status:t}=l.getState();o.items=e,o.setAttribute(`status`,t),s.textContent=t===`error`?`Couldn't load movies.`:t===`loading`?`Searching…`:`${e.length} ${e.length===1?`movie`:`movies`}`};l.subscribe(u),u(),o.addEventListener(`querychange`,e=>{c.textContent=e.detail.value,l.setQuery(e.detail.value)})}export{o as mount};