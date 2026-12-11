import"../chunks/toolbar-Bc3Fb2H9.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`}]];function i(i){i.innerHTML=`
    <ui-toolbar aria-label="Pull request">
      <ui-toolbar-button>
        <button aria-label="Approve">
          ${e(t,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-toolbar-button>
      <ui-toolbar-button>
        <button aria-label="Comment">
          ${e(r,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-toolbar-button>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-link>
        <a href="#files">Files Changed</a>
      </ui-toolbar-link>
      <ui-toolbar-link>
        <a href="#checks">Checks</a>
      </ui-toolbar-link>
    </ui-toolbar>
  `,i.querySelector(`[aria-label="Approve"]`).addEventListener(`click`,()=>n(i,`Approved`)),i.querySelector(`[aria-label="Comment"]`).addEventListener(`click`,()=>n(i,`Comment`));for(let e of i.querySelectorAll(`a`))e.addEventListener(`click`,t=>{t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||(t.preventDefault(),n(i,`Opened ${e.textContent}`))})}export{i as mount};