import{a as c}from"../chunks/chunk-5ATPC6II.js";import{a as l,d as u,e as s}from"../chunks/chunk-R5T2HNMZ.js";import{a as d,m as i,n as o}from"../chunks/chunk-V4LHUZ3D.js";var e="2026-10-16",m=[{label:"Last 7 Days",range:[l(e,-6),e]},{label:"This Month",range:[u(e),s(e)]},{label:"Next 30 Days",range:[e,l(e,29)]}];function b(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${m.map((t,n)=>`<button type="button" data-size="sm" data-preset="${n}">${t.label}</button>`).join("")}
      </div>
      <ui-calendar mode="range" today="${e}" default-month="2026-10">
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${d(i,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${d(o,{"aria-hidden":"true"}).outerHTML}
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
  `);let r=c();a.querySelector("ui-calendar").controller=r;for(let t of a.querySelectorAll("[data-preset]")){let{range:n}=m[Number(t.dataset.preset)];t.addEventListener("click",()=>{r.setValue([...n]),r.focus(n[0])})}}export{b as mount};
