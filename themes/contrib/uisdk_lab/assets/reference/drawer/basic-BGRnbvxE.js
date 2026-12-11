import"../chunks/drawer-x1HUB6-t.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";var r={initial:350,min:200,max:400,step:10};function i(i){i.innerHTML=`
    <ui-drawer>
      <ui-drawer-trigger><button>Open Drawer</button></ui-drawer-trigger>
      <ui-drawer-backdrop hidden></ui-drawer-backdrop>
      <ui-drawer-content hidden>
        <div data-slot="grip" aria-hidden="true"></div>

        <div data-slot="stack">
          <ui-drawer-title>Move goal</ui-drawer-title>
          <ui-drawer-description>Set your daily activity goal.</ui-drawer-description>
        </div>

        <div data-slot="row">
          <button type="button" aria-label="Decrease">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
          <div data-slot="stack">
            <div aria-live="polite"></div>
            <div data-slot="hint">Calories/day</div>
          </div>
          <button type="button" aria-label="Increase">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
        </div>

        <div data-slot="stack">
          <ui-drawer-close value="submit"><button data-variant="solid">Submit</button></ui-drawer-close>
          <ui-drawer-close><button>Cancel</button></ui-drawer-close>
        </div>
      </ui-drawer-content>
    </ui-drawer>
  `;let a=i.querySelector(`[aria-live]`),o=i.querySelector(`[aria-label="Decrease"]`),s=i.querySelector(`[aria-label="Increase"]`),c=r.initial,l=()=>{a.textContent=String(c),o.disabled=c<=r.min,s.disabled=c>=r.max};o.addEventListener(`click`,()=>{c-=r.step,l()}),s.addEventListener(`click`,()=>{c+=r.step,l()}),l()}export{i as mount};