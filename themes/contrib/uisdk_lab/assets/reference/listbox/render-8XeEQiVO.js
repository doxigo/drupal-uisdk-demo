import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";var t=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],n=[{value:`next`,label:`Next.js`},{value:`remix`,label:`Remix`},{value:`astro`,label:`Astro`},{value:`nuxt`,label:`Nuxt`},{value:`sveltekit`,label:`SvelteKit`}];function r(r){r.innerHTML=`
    <ui-listbox default-value="next" activation="manual" aria-label="Framework docs">
      ${n.map(e=>`
            <ui-listbox-item value="${e.value}" label="${e.label}" as-child>
              <a href="#${e.value}">
                <span>${e.label}</span>
              </a>
            </ui-listbox-item>`).join(``)}
    </ui-listbox>
  `;let i=r.querySelector(`ui-listbox`),a=e(t,{"aria-hidden":`true`});function o(){let e=r.querySelector(`a[href="#${i.value}"]`);e?e.append(a):a.remove()}o(),i.addEventListener(`valuechange`,o)}export{r as mount};