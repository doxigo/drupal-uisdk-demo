import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[{value:`next`,label:`Next.js`},{value:`remix`,label:`Remix`},{value:`astro`,label:`Astro`},{value:`nuxt`,label:`Nuxt`},{value:`sveltekit`,label:`SvelteKit`}];function r(r){r.innerHTML=`
    <ui-listbox read-only default-value="nuxt" aria-label="Framework">
      ${n.map(n=>`
            <ui-listbox-item value="${n.value}">
              ${n.label}
              <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join(``)}
    </ui-listbox>
  `}export{r as mount};