import{a as e}from"../chunks/chunk-M6JXTHZX.js";function i(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-toolbar loop="false" aria-label="Pages">
      ${["First","Previous","Next","Last"].map(o=>`
            <ui-toolbar-button>
              <button>${o}</button>
            </ui-toolbar-button>
          `).join("")}
    </ui-toolbar>
  `);for(let o of t.querySelectorAll("button"))o.addEventListener("click",()=>e(t,`${o.textContent} page`))}export{i as mount};
