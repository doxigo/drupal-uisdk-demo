import{a as b}from"../chunks/chunk-M6JXTHZX.js";function n(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-toolbar aria-label="Message">
      <ui-toolbar-button>
        <button>Reply</button>
      </ui-toolbar-button>
      <ui-toolbar-button disabled>
        <button>Archive</button>
      </ui-toolbar-button>
      <ui-toolbar-button disabled focusable-when-disabled="false">
        <button>Delete</button>
      </ui-toolbar-button>
    </ui-toolbar>
  `);for(let o of t.querySelectorAll("button"))o.addEventListener("click",()=>b(t,o.textContent))}export{n as mount};
