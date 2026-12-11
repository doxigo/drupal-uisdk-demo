import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/async-options-Bpn7RxN0.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{t as r}from"../chunks/chevron-down-DEpoDgUF.js";var i=[`The Shawshank Redemption`,`The Godfather`,`The Dark Knight`,`Pulp Fiction`,`Schindler's List`,`The Lord of the Rings`,`Fight Club`,`Forrest Gump`,`Inception`,`The Matrix`,`Goodfellas`,`Interstellar`,`Parasite`,`Spirited Away`,`Whiplash`,`The Prestige`,`The Departed`,`Gladiator`,`Alien`,`Casablanca`,`Amélie`,`Arrival`];function a(e,{signal:t,page:n}){return new Promise((r,a)=>{let o=setTimeout(()=>{let t=e.trim().toLowerCase(),a=i.filter(e=>e.toLowerCase().includes(t)).map(e=>({value:e.toLowerCase().replace(/\W+/g,`-`),label:e}));r({items:a.slice(n*5,n*5+5),hasMore:a.length>n*5+5})},500);t.addEventListener(`abort`,()=>{clearTimeout(o),a(t.reason)})})}function o(i){i.innerHTML=`
    <ui-combobox filter="false">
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
        <ui-combobox-empty>No movies found.</ui-combobox-empty>
        <ui-combobox-list></ui-combobox-list>
        <ui-combobox-status></ui-combobox-status>
      </ui-combobox-content>
      <template>
        <ui-combobox-item>
          <ui-combobox-item-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
        </ui-combobox-item>
      </template>
    </ui-combobox>
  `;let o=i.querySelector(`ui-combobox`),s=i.querySelector(`ui-combobox-status`),c=e(a,{immediate:!0}),l=()=>{let{items:e,status:t,hasMore:n}=c.getState();o.items=e,o.setAttribute(`status`,t),s.textContent=t===`loading`?`Loading more…`:n?`${e.length} loaded`:`All ${e.length}`};c.subscribe(l),l(),o.addEventListener(`querychange`,e=>c.setQuery(e.detail.value)),o.addEventListener(`loadmore`,()=>c.loadMore())}export{o as mount};