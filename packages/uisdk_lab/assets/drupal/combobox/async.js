import{a as m}from"../chunks/chunk-KJFMLJ34.js";import{a as u,k as b,l as c}from"../chunks/chunk-V4LHUZ3D.js";var l=["The Shawshank Redemption","The Godfather","The Dark Knight","Pulp Fiction","Schindler's List","The Lord of the Rings","Fight Club","Forrest Gump","Inception","The Matrix","Goodfellas","Interstellar","Parasite","Spirited Away","Whiplash","The Prestige","The Departed","Gladiator","Alien","Casablanca","Am\xE9lie","Arrival"];function d(o,{signal:t}){return new Promise((r,n)=>{let i=setTimeout(()=>{let a=o.trim().toLowerCase();r(l.filter(e=>e.toLowerCase().includes(a)).map(e=>({value:e.toLowerCase().replace(/\W+/g,"-"),label:e})))},500);t.addEventListener("abort",()=>{clearTimeout(i),n(t.reason)})})}function p(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox filter="false" default-query="the">
      <div data-slot="stack">
        <ui-combobox-label>Movie</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search movies\u2026" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show movies">${u(c,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-status></ui-combobox-status>
        <ui-combobox-empty>No movies match \u201C<span>the</span>\u201D.</ui-combobox-empty>
        <ui-combobox-list></ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-item>
          <ui-combobox-item-indicator>${u(b,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
        </ui-combobox-item>
      </template>
    </ui-combobox>
  `);let t=o.querySelector("ui-combobox"),r=o.querySelector("ui-combobox-status"),n=o.querySelector("ui-combobox-empty span"),i=m(d,{debounce:300,query:"the",immediate:!0}),a=()=>{let{items:e,status:s}=i.getState();t.items=e,t.setAttribute("status",s),r.textContent=s==="error"?"Couldn't load movies.":s==="loading"?"Searching\u2026":`${e.length} ${e.length===1?"movie":"movies"}`};i.subscribe(a),a(),t.addEventListener("querychange",e=>{n.textContent=e.detail.value,i.setQuery(e.detail.value)})}export{p as mount};
