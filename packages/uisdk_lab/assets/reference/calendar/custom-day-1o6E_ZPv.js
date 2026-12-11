import{k as e}from"../chunks/format-DiirAXeV.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as r}from"../chunks/chevron-right-C9isejyZ.js";import"../chunks/calendar-l5BpzIgt.js";var i=e=>80+Number(e.slice(8))*7%5*10;function a(a){a.innerHTML=`
    <ui-calendar today="2026-10-16" default-value="2026-10-16">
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
  `;let o=a.querySelector(`ui-calendar`),s=()=>{for(let e of o.querySelectorAll(`ui-calendar-day`)){let t=e.querySelector(`[data-label]`);if(t.textContent)continue;let n=e.getAttribute(`value`);t.textContent=String(Number(n.slice(8))),e.querySelector(`[data-price]`).textContent=`$${i(n)}`}let t=o.querySelector(`ui-calendar-week`);o.querySelectorAll(`ui-calendar-weekday`).forEach((n,r)=>{let i=n.getAttribute(`aria-label`),a=t?.children[r]?.getAttribute(`value`);if(!i||!a||n.firstElementChild)return;let o=document.createElement(`abbr`);o.title=i,o.toggleAttribute(`data-weekend`,e(a)===0||e(a)===6),o.append(...n.childNodes),n.append(o)})},c=new MutationObserver(s);return c.observe(o,{childList:!0,subtree:!0,attributeFilter:[`aria-label`]}),s(),()=>c.disconnect()}export{a as mount};