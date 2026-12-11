import{b as v}from"../chunks/chunk-R5T2HNMZ.js";import{a as u,m as h,n as m}from"../chunks/chunk-V4LHUZ3D.js";function g(r){let t=new Date(`${r}T00:00:00Z`);t.setUTCDate(t.getUTCDate()+3-(t.getUTCDay()+6)%7);let n=new Date(Date.UTC(t.getUTCFullYear(),0,4)),i=(t.getTime()-n.getTime())/864e5;return 1+Math.round((i-3+(n.getUTCDay()+6)%7)/7)}function b(r){r.hasChildNodes()||(r.innerHTML=`
    <ui-calendar default-value="2026-10-16" week-starts-on="1">
      <div data-slot="row">
        <ui-calendar-previous>
          <button data-variant="ghost">
            ${u(h,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-calendar-previous>
        <ui-calendar-heading></ui-calendar-heading>
        <ui-calendar-next>
          <button data-variant="ghost">
            ${u(m,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-calendar-next>
      </div>
      <ui-calendar-grid>
        <ui-calendar-weekdays>
          <div>
            <span role="columnheader"><abbr title="Week">Wk</abbr></span>
            ${Array.from({length:7},(e,d)=>`<ui-calendar-weekday index="${d}"></ui-calendar-weekday>`).join("")}
          </div>
        </ui-calendar-weekdays>
        <ui-calendar-weeks>
          <template><ui-calendar-day></ui-calendar-day></template>
        </ui-calendar-weeks>
      </ui-calendar-grid>
    </ui-calendar>
  `);let t=r.querySelector("ui-calendar"),n=r.querySelector("ui-calendar-previous button"),i=r.querySelector("ui-calendar-weeks"),o=e=>{n.setAttribute("title",`Show ${v(`${e}-01`,-1).slice(0,7)}`)},l=()=>{for(let e of i.querySelectorAll("ui-calendar-week")){let d=e.querySelector("ui-calendar-day[value]")?.getAttribute("value");if(!d)continue;let a=e.querySelector(':scope > [role="rowheader"]');a||(a=document.createElement("span"),a.setAttribute("role","rowheader"),a.dataset.slot="hint"),e.firstElementChild!==a&&e.prepend(a);let c=String(g(d));a.textContent!==c&&(a.textContent=c)}},s=new MutationObserver(l);return s.observe(i,{childList:!0,subtree:!0}),l(),o(t.month),t.addEventListener("monthchange",e=>o(e.detail.value)),()=>s.disconnect()}export{b as mount};
