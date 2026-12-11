import{a}from"../chunks/chunk-M6JXTHZX.js";import{a as l,k as t}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"next",label:"Next.js"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"nuxt",label:"Nuxt"},{value:"sveltekit",label:"SvelteKit"}];function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-listbox activation="manual" virtual-focus aria-label="Framework">
      ${u.map(e=>`
            <ui-listbox-item value="${e.value}">
              ${e.label}
              <ui-listbox-item-indicator>${l(t,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `),i.querySelector("ui-listbox").addEventListener("valuechange",e=>{a(i,`${e.detail.value??"Nothing"} (${e.detail.reason})`)})}export{r as mount};
