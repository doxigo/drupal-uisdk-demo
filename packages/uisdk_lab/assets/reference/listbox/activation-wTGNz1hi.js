import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/file-CvpVdIB5.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:`readme`,label:`README.md`},{value:`package`,label:`package.json`},{value:`tsconfig`,label:`tsconfig.json`},{value:`index`,label:`index.ts`},{value:`styles`,label:`styles.css`},{value:`logo`,label:`logo.svg`}];function i(i){i.innerHTML=`
    <ui-listbox multiple activation="automatic" default-value="readme" aria-label="Files">
      ${r.map(n=>`
            <ui-listbox-item value="${n.value}">
              <ui-listbox-item-icon>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-icon>
              ${n.label}
            </ui-listbox-item>`).join(``)}
    </ui-listbox>
  `,i.querySelector(`ui-listbox`).addEventListener(`valuechange`,e=>{n(i,`${e.detail.value.length} selected (${e.detail.reason})`)})}export{i as mount};