import"../chunks/toolbar-Bc3Fb2H9.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-toolbar loop="false" aria-label="Pages">
      ${[`First`,`Previous`,`Next`,`Last`].map(e=>`
            <ui-toolbar-button>
              <button>${e}</button>
            </ui-toolbar-button>
          `).join(``)}
    </ui-toolbar>
  `;for(let n of t.querySelectorAll(`button`))n.addEventListener(`click`,()=>e(t,`${n.textContent} page`))}export{t as mount};