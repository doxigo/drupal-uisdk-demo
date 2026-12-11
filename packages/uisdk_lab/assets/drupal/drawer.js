import{T as o,_ as l,a as r}from"./chunks/chunk-V4LHUZ3D.js";var i={initial:350,min:200,max:400,step:10};function c(e){e.hasChildNodes()||(e.innerHTML=`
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
          <button type="button" aria-label="Decrease">${r(o,{"aria-hidden":"true"}).outerHTML}</button>
          <div data-slot="stack">
            <div aria-live="polite"></div>
            <div data-slot="hint">Calories/day</div>
          </div>
          <button type="button" aria-label="Increase">${r(l,{"aria-hidden":"true"}).outerHTML}</button>
        </div>

        <div data-slot="stack">
          <ui-drawer-close value="submit"><button data-variant="solid">Submit</button></ui-drawer-close>
          <ui-drawer-close><button>Cancel</button></ui-drawer-close>
        </div>
      </ui-drawer-content>
    </ui-drawer>
  `);let u=e.querySelector("[aria-live]"),d=e.querySelector('[aria-label="Decrease"]'),n=e.querySelector('[aria-label="Increase"]'),t=i.initial,a=()=>{u.textContent=String(t),d.disabled=t<=i.min,n.disabled=t>=i.max};d.addEventListener("click",()=>{t-=i.step,a()}),n.addEventListener("click",()=>{t+=i.step,a()}),a()}export{c as mount};
