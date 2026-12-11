import{a as i,k as t}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"next",label:"Next.js"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"nuxt",label:"Nuxt"},{value:"sveltekit",label:"SvelteKit"}];function o(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-listbox read-only default-value="nuxt" aria-label="Framework">
      ${a.map(l=>`
            <ui-listbox-item value="${l.value}">
              ${l.label}
              <ui-listbox-item-indicator>${i(t,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `)}export{o as mount};
