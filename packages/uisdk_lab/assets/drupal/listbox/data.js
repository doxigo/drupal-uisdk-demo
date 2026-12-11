import{a as s}from"../chunks/chunk-M6JXTHZX.js";import{a as l,k as r}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:{id:"hobby",price:0},label:"Hobby"},{value:{id:"pro",price:20},label:"Pro"},{value:{id:"team",price:50},label:"Team"},{value:{id:"enterprise",price:200},label:"Enterprise",disabled:!0}];function d(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-listbox default-value="pro" aria-label="Plan">
      <template>
        <ui-listbox-item>
          <ui-listbox-item-indicator>${l(r,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
        </ui-listbox-item>
      </template>
    </ui-listbox>
  `);let a=t.querySelector("ui-listbox");a.itemToValue=i=>i.id,a.isItemEqualToValue=(i,e)=>i.id===e.id,a.items=n,a.addEventListener("valuechange",i=>{let e=i.detail.value;s(t,e?`${e.id}, $${e.price} a month`:"No plan")})}export{d as mount};
