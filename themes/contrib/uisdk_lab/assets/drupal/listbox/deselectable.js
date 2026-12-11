import{a}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as t}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"next",label:"Next.js"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"nuxt",label:"Nuxt"},{value:"sveltekit",label:"SvelteKit"}];function s(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-listbox deselectable default-value="astro" aria-label="Framework">
      ${u.map(e=>`
            <ui-listbox-item value="${e.value}">
              ${e.label}
              <ui-listbox-item-indicator>${i(t,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `),l.querySelector("ui-listbox").addEventListener("valuechange",e=>{a(l,`${e.detail.value??"Nothing"} (${e.detail.reason})`)})}export{s as mount};
