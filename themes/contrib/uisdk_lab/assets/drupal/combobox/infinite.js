import{a as c}from"../chunks/chunk-KJFMLJ34.js";import{a as m,k as u,l}from"../chunks/chunk-V4LHUZ3D.js";var d=["The Shawshank Redemption","The Godfather","The Dark Knight","Pulp Fiction","Schindler's List","The Lord of the Rings","Fight Club","Forrest Gump","Inception","The Matrix","Goodfellas","Interstellar","Parasite","Spirited Away","Whiplash","The Prestige","The Departed","Gladiator","Alien","Casablanca","Am\xE9lie","Arrival"];function h(t,{signal:e,page:a}){return new Promise((i,r)=>{let o=setTimeout(()=>{let n=t.trim().toLowerCase(),s=d.filter(b=>b.toLowerCase().includes(n)).map(b=>({value:b.toLowerCase().replace(/\W+/g,"-"),label:b}));i({items:s.slice(a*5,a*5+5),hasMore:s.length>a*5+5})},500);e.addEventListener("abort",()=>{clearTimeout(o),r(e.reason)})})}function p(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-combobox filter="false">
      <div data-slot="stack">
        <ui-combobox-label>Movie</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search movies\u2026" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show movies">${m(l,{"aria-hidden":"true"}).outerHTML}</button>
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
          <ui-combobox-item-indicator>${m(u,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
        </ui-combobox-item>
      </template>
    </ui-combobox>
  `);let e=t.querySelector("ui-combobox"),a=t.querySelector("ui-combobox-status"),i=c(h,{immediate:!0}),r=()=>{let{items:o,status:n,hasMore:s}=i.getState();e.items=o,e.setAttribute("status",n),a.textContent=n==="loading"?"Loading more\u2026":s?`${o.length} loaded`:`All ${o.length}`};i.subscribe(r),r(),e.addEventListener("querychange",o=>i.setQuery(o.detail.value)),e.addEventListener("loadmore",()=>i.loadMore())}export{p as mount};
