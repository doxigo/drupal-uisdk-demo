import{C as u,a as n}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"next",label:"Next.js"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"nuxt",label:"Nuxt"},{value:"sveltekit",label:"SvelteKit"}];function v(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-listbox default-value="next" activation="manual" aria-label="Framework docs">
      ${s.map(e=>`
            <ui-listbox-item value="${e.value}" label="${e.label}" as-child>
              <a href="#${e.value}">
                <span>${e.label}</span>
              </a>
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `);let a=l.querySelector("ui-listbox"),t=n(u,{"aria-hidden":"true"});function i(){let e=l.querySelector(`a[href="#${a.value}"]`);e?e.append(t):t.remove()}i(),a.addEventListener("valuechange",i)}export{v as mount};
