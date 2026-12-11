import{a}from"../chunks/chunk-M6JXTHZX.js";import{S as i,a as r,k as o}from"../chunks/chunk-V4LHUZ3D.js";function b(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-toolbar aria-label="Pull request">
      <ui-toolbar-button>
        <button aria-label="Approve">
          ${r(o,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-toolbar-button>
      <ui-toolbar-button>
        <button aria-label="Comment">
          ${r(i,{"aria-hidden":"true"}).outerHTML}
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
  `),e.querySelector('[aria-label="Approve"]').addEventListener("click",()=>a(e,"Approved")),e.querySelector('[aria-label="Comment"]').addEventListener("click",()=>a(e,"Comment"));for(let l of e.querySelectorAll("a"))l.addEventListener("click",t=>{t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||(t.preventDefault(),a(e,`Opened ${l.textContent}`))})}export{b as mount};
