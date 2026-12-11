import{c as u}from"../chunks/chunk-R5T2HNMZ.js";import{a as d,m as s,n as b}from"../chunks/chunk-V4LHUZ3D.js";var m=t=>80+Number(t.slice(8))*7%5*10;function g(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-calendar today="2026-10-16" default-value="2026-10-16">
      <div data-slot="row">
        <ui-calendar-previous>
          <button data-variant="ghost">
            ${d(s,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-calendar-previous>
        <ui-calendar-heading></ui-calendar-heading>
        <ui-calendar-next>
          <button data-variant="ghost">
            ${d(b,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-calendar-next>
      </div>
      <ui-calendar-grid>
        <ui-calendar-weekdays>
          <template><ui-calendar-weekday></ui-calendar-weekday></template>
        </ui-calendar-weekdays>
        <ui-calendar-weeks>
          <template>
            <ui-calendar-day>
              <span data-slot="stack">
                <span data-label></span>
                <span data-slot="hint" data-price></span>
              </span>
            </ui-calendar-day>
          </template>
        </ui-calendar-weeks>
      </ui-calendar-grid>
    </ui-calendar>
  `);let r=t.querySelector("ui-calendar"),c=()=>{for(let e of r.querySelectorAll("ui-calendar-day")){let n=e.querySelector("[data-label]");if(n.textContent)continue;let a=e.getAttribute("value");n.textContent=String(Number(a.slice(8))),e.querySelector("[data-price]").textContent=`$${m(a)}`}let p=r.querySelector("ui-calendar-week");r.querySelectorAll("ui-calendar-weekday").forEach((e,n)=>{let a=e.getAttribute("aria-label"),l=p?.children[n]?.getAttribute("value");if(!a||!l||e.firstElementChild)return;let i=document.createElement("abbr");i.title=a,i.toggleAttribute("data-weekend",u(l)===0||u(l)===6),i.append(...e.childNodes),e.append(i)})},o=new MutationObserver(c);return o.observe(r,{childList:!0,subtree:!0,attributeFilter:["aria-label"]}),c(),()=>o.disconnect()}export{g as mount};
