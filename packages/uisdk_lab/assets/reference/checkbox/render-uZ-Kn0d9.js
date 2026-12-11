import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`design`,label:`Design`,checked:!0},{value:`engineering`,label:`Engineering`,checked:!1},{value:`marketing`,label:`Marketing`,checked:!1},{value:`sales`,label:`Sales`,checked:!1}],i=r=>e(r?t:n,{"aria-hidden":`true`}).outerHTML;function a(e){e.innerHTML=`
    <fieldset>
      <legend>Topics you follow</legend>
      <div data-slot="row">
        ${r.map(e=>`<ui-checkbox name="topics" value="${e.value}"${e.checked?` default-checked`:``}>${i(e.checked)}${e.label}</ui-checkbox>`).join(``)}
      </div>
    </fieldset>
  `;let t=e=>{e.querySelector(`svg`).outerHTML=i(e.hasAttribute(`data-checked`))};new MutationObserver(e=>e.forEach(e=>t(e.target))).observe(e,{subtree:!0,attributeFilter:[`data-checked`]}),e.querySelectorAll(`ui-checkbox`).forEach(t)}export{a as mount};