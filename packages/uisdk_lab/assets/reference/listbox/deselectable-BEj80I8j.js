import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:`next`,label:`Next.js`},{value:`remix`,label:`Remix`},{value:`astro`,label:`Astro`},{value:`nuxt`,label:`Nuxt`},{value:`sveltekit`,label:`SvelteKit`}];function i(i){i.innerHTML=`
    <ui-listbox deselectable default-value="astro" aria-label="Framework">
      ${r.map(n=>`
            <ui-listbox-item value="${n.value}">
              ${n.label}
              <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join(``)}
    </ui-listbox>
  `,i.querySelector(`ui-listbox`).addEventListener(`valuechange`,e=>{n(i,`${e.detail.value??`Nothing`} (${e.detail.reason})`)})}export{i as mount};