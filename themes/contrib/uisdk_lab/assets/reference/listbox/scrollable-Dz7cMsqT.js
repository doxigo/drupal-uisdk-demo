import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=Array.from({length:27},(e,t)=>{let n=t-12,r=`UTC${n<0?`−`:`+`}${String(Math.abs(n)).padStart(2,`0`)}:00`;return{value:`utc${n}`,label:r}});function i(i){i.innerHTML=`
    <ui-listbox default-value="utc9" aria-label="Time zone">
      ${r.map((n,r)=>`
            <ui-listbox-item value="${n.value}" index="${r}">
              ${n.label}
              <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join(``)}
    </ui-listbox>
  `,i.querySelector(`ui-listbox`).addEventListener(`highlight`,e=>{let{value:t,index:a}=e.detail;t&&n(i,`Focused ${r[a].label} (${a+1} of ${r.length})`)})}export{i as mount};