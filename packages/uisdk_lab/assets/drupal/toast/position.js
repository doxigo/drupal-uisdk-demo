import{f as r}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import"../chunks/chunk-EY4UNVZD.js";import{a as n,k as o,l as u}from"../chunks/chunk-V4LHUZ3D.js";var d=[{value:"top",label:"Top"},{value:"bottom",label:"Bottom"}],v=[{value:"start",label:"Start"},{value:"center",label:"Center"},{value:"end",label:"End"}],b=n(o,{"aria-hidden":"true"}).outerHTML,g=n(u,{"aria-hidden":"true"}).outerHTML;function c(t,e,i,a){return`
    <ui-select data-attribute="${t}" default-value="${i}">
      <ui-select-label>${e}</ui-select-label>
      <ui-select-trigger>
        <button>
          <ui-select-value></ui-select-value>
          ${g}
        </button>
      </ui-select-trigger>
      <ui-select-content hidden>
        ${a.map(l=>`
              <ui-select-item value="${l.value}">
                ${l.label}
                <ui-select-item-indicator>${b}</ui-select-item-indicator>
              </ui-select-item>
            `).join("")}
      </ui-select-content>
    </ui-select>
  `}function f(t){let e=r();t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${c("side","Side","bottom",d)}
        ${c("align","Align","end",v)}
      </div>
      <button>Create Event</button>
      <ui-toast-region side="bottom" align="end">
        <template>
          <ui-toast>
            <div data-slot="stack">
              <ui-toast-title></ui-toast-title>
              <ui-toast-description></ui-toast-description>
            </div>
          </ui-toast>
        </template>
      </ui-toast-region>
    </div>
  `);let i=t.querySelector("ui-toast-region");i.toaster=e;for(let a of t.querySelectorAll("ui-select"))a.addEventListener("valuechange",l=>{let s=l.detail.value;typeof s=="string"&&i.setAttribute(a.dataset.attribute,s)});return t.querySelector("[data-slot='controls'] + button").addEventListener("click",()=>e("Event created",{description:"Friday, June 12 at 10:00 AM"})),()=>{e.dismiss()}}export{f as mount};
