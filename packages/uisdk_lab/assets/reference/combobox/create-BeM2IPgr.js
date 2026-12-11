import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/loader-circle-BrJxa75y.js";import{t as r}from"../chunks/plus-Dp79k_MV.js";var i=[`Bug`,`Feature`,`Documentation`,`Design`,`Performance`,`Security`,`Testing`];function a(e){return new Promise((t,n)=>setTimeout(()=>e.length>20?n(/* @__PURE__ */ Error(`Labels are 20 characters at most.`)):t(),800))}var o=n=>`
  <ui-combobox-item value="${n}">
    ${n}
    <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
  </ui-combobox-item>
`;function s(t){t.innerHTML=`
    <ui-combobox multiple default-value="Bug">
      <div data-slot="stack">
        <ui-combobox-label>Labels</ui-combobox-label>
        <ui-combobox-chips>
          <ui-combobox-input>
            <input placeholder="Add or create a label…" />
          </ui-combobox-input>
        </ui-combobox-chips>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-list>
          ${i.map(o).join(``)}
          <ui-combobox-create min-length="2">
            ${e(n,{"data-slot":`spinner`,"data-show":`pending`,"aria-hidden":`true`}).outerHTML}
            <span data-show="pending">Creating “<span data-query></span>”…</span>
            ${e(r,{"data-hide":`pending`,"aria-hidden":`true`}).outerHTML}
            <span data-slot="stack" data-hide="pending">
              <span>Create “<span data-query></span>”</span>
              <span data-error data-slot="hint"></span>
            </span>
          </ui-combobox-create>
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">×</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `;let s=t.querySelector(`ui-combobox`),c=t.querySelector(`[data-error]`);s.addEventListener(`querychange`,e=>{let n=e.detail.value.trim();for(let e of t.querySelectorAll(`[data-query]`))e.textContent=n}),s.addEventListener(`create`,e=>{let{value:n,waitUntil:r}=e.detail;c.textContent=``,r(a(n).then(()=>{t.querySelector(`ui-combobox-create`).insertAdjacentHTML(`beforebegin`,o(n)),s.value=[...s.value,n]},e=>{throw c.textContent=e.message,e}))})}export{s as mount};