import{x as e}from"../chunks/format-DiirAXeV.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as r}from"../chunks/chevron-right-C9isejyZ.js";import"../chunks/calendar-l5BpzIgt.js";function i(e){let t=/* @__PURE__ */ new Date(`${e}T00:00:00Z`);t.setUTCDate(t.getUTCDate()+3-(t.getUTCDay()+6)%7);let n=new Date(Date.UTC(t.getUTCFullYear(),0,4)),r=(t.getTime()-n.getTime())/864e5;return 1+Math.round((r-3+(n.getUTCDay()+6)%7)/7)}function a(a){a.innerHTML=`
    <ui-calendar default-value="2026-10-16" week-starts-on="1">
      <div data-slot="row">
        <ui-calendar-previous>
          <button data-variant="ghost">
            ${t(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-calendar-previous>
        <ui-calendar-heading></ui-calendar-heading>
        <ui-calendar-next>
          <button data-variant="ghost">
            ${t(r,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-calendar-next>
      </div>
      <ui-calendar-grid>
        <ui-calendar-weekdays>
          <div>
            <span role="columnheader"><abbr title="Week">Wk</abbr></span>
            ${Array.from({length:7},(e,t)=>`<ui-calendar-weekday index="${t}"></ui-calendar-weekday>`).join(``)}
          </div>
        </ui-calendar-weekdays>
        <ui-calendar-weeks>
          <template><ui-calendar-day></ui-calendar-day></template>
        </ui-calendar-weeks>
      </ui-calendar-grid>
    </ui-calendar>
  `;let o=a.querySelector(`ui-calendar`),s=a.querySelector(`ui-calendar-previous button`),c=a.querySelector(`ui-calendar-weeks`),l=t=>{s.setAttribute(`title`,`Show ${e(`${t}-01`,-1).slice(0,7)}`)},u=()=>{for(let e of c.querySelectorAll(`ui-calendar-week`)){let t=e.querySelector(`ui-calendar-day[value]`)?.getAttribute(`value`);if(!t)continue;let n=e.querySelector(`:scope > [role="rowheader"]`);n||(n=document.createElement(`span`),n.setAttribute(`role`,`rowheader`),n.dataset.slot=`hint`),e.firstElementChild!==n&&e.prepend(n);let r=String(i(t));n.textContent!==r&&(n.textContent=r)}},d=new MutationObserver(u);return d.observe(c,{childList:!0,subtree:!0}),u(),l(o.month),o.addEventListener(`monthchange`,e=>l(e.detail.value)),()=>d.disconnect()}export{a as mount};