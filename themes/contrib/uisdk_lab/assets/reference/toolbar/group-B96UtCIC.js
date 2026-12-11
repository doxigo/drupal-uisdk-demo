import"../chunks/toolbar-Bc3Fb2H9.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/copy-B2HtL21e.js";import{n,t as r}from"../chunks/undo-KaJzuz80.js";import{log as i}from"../shared/log-DJU3a264.js";var a=[{label:`Cut`,icon:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]},{label:`Copy`,icon:t},{label:`Paste`,icon:[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`}]]}];function o(t){t.innerHTML=`
    <ui-toolbar aria-label="Edit">
      <ui-toolbar-group aria-label="Clipboard">
        ${a.map(t=>`
              <ui-toolbar-button>
                <button aria-label="${t.label}">
                  ${e(t.icon,{"aria-hidden":`true`}).outerHTML}
                </button>
              </ui-toolbar-button>
            `).join(``)}
      </ui-toolbar-group>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-group disabled aria-label="History">
        <ui-toolbar-button>
          <button aria-label="Undo">
            ${e(r,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-toolbar-button>
        <ui-toolbar-button>
          <button aria-label="Redo">
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-toolbar-button>
      </ui-toolbar-group>
    </ui-toolbar>
  `,t.querySelectorAll(`[aria-label="Clipboard"] button`).forEach((e,n)=>{e.addEventListener(`click`,()=>i(t,a[n].label))})}export{o as mount};