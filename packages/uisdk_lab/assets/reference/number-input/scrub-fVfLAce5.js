import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/move-horizontal-C_mLFh8A.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{label:`X position`,handle:`X`,defaultValue:120},{label:`Y position`,handle:`Y`,defaultValue:48},{label:`Width`,handle:`W`,defaultValue:320,min:0},{label:`Height`,handle:`H`,defaultValue:240,min:0}];function i(i){let a=`frame-${crypto.randomUUID()}`;i.innerHTML=`
    <div data-slot="card" role="group" aria-labelledby="${a}">
      <h3 id="${a}">Frame</h3>
      <div data-slot="grid">
        ${r.map(({label:n,handle:r,defaultValue:i,min:a})=>`
              <ui-number-input default-value="${i}"${a===void 0?``:` min="${a}"`}>
                <ui-number-input-group>
                  <ui-number-input-scrub-area pixels-per-step="1">
                    <span aria-hidden="true">${r}</span>
                    <ui-number-input-scrub-area-cursor>
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </ui-number-input-scrub-area-cursor>
                  </ui-number-input-scrub-area>
                  <ui-number-input-control>
                    <input aria-label="${n}" />
                  </ui-number-input-control>
                </ui-number-input-group>
              </ui-number-input>
            `).join(``)}
      </div>
    </div>
  `,i.querySelectorAll(`ui-number-input`).forEach((e,t)=>{e.addEventListener(`valuecommit`,e=>{n(i,`${r[t].label} ${e.detail.value??`empty`}`)})})}export{i as mount};