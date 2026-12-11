import{O as e,T as t,b as n}from"../chunks/format-DiirAXeV.js";import{a as r}from"../chunks/calendar-DmoHRuXK.js";import{t as i}from"../chunks/createElement-2t5uZz0W.js";import{t as a}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as o}from"../chunks/chevron-right-C9isejyZ.js";import"../chunks/calendar-l5BpzIgt.js";var s=`2026-10-16`,c=[{label:`Last 7 Days`,range:[n(s,-6),s]},{label:`This Month`,range:[e(s),t(s)]},{label:`Next 30 Days`,range:[s,n(s,29)]}];function l(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${c.map((e,t)=>`<button type="button" data-size="sm" data-preset="${t}">${e.label}</button>`).join(``)}
      </div>
      <ui-calendar mode="range" today="${s}" default-month="2026-10">
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${i(a,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${i(o,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-calendar-next>
        </div>
        <ui-calendar-grid>
          <ui-calendar-weekdays>
            <template><ui-calendar-weekday></ui-calendar-weekday></template>
          </ui-calendar-weekdays>
          <ui-calendar-weeks>
            <template><ui-calendar-day></ui-calendar-day></template>
          </ui-calendar-weeks>
        </ui-calendar-grid>
      </ui-calendar>
    </div>
  `;let t=r();e.querySelector(`ui-calendar`).controller=t;for(let n of e.querySelectorAll(`[data-preset]`)){let{range:e}=c[Number(n.dataset.preset)];n.addEventListener(`click`,()=>{t.setValue([...e]),t.focus(e[0])})}}export{l as mount};