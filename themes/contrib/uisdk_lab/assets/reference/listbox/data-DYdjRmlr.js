import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:{id:`hobby`,price:0},label:`Hobby`},{value:{id:`pro`,price:20},label:`Pro`},{value:{id:`team`,price:50},label:`Team`},{value:{id:`enterprise`,price:200},label:`Enterprise`,disabled:!0}];function i(i){i.innerHTML=`
    <ui-listbox default-value="pro" aria-label="Plan">
      <template>
        <ui-listbox-item>
          <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
        </ui-listbox-item>
      </template>
    </ui-listbox>
  `;let a=i.querySelector(`ui-listbox`);a.itemToValue=e=>e.id,a.isItemEqualToValue=(e,t)=>e.id===t.id,a.items=r,a.addEventListener(`valuechange`,e=>{let t=e.detail.value;n(i,t?`${t.id}, $${t.price} a month`:`No plan`)})}export{i as mount};