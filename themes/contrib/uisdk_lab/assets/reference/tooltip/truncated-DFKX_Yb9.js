import"../chunks/tooltip-DRWUaR2t.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/file-CvpVdIB5.js";var n=[`Quarterly report, final revised version for the board.pdf`,`Notes.txt`,`Design review recording, October 2nd.mp4`,`Budget.xlsx`];function r(r){r.innerHTML=`
    <ul>
      ${n.map(n=>`
      <li>
        <ui-tooltip type="label">
          <ui-tooltip-trigger><button>${e(t,{"aria-hidden":`true`}).outerHTML}<span>${n}</span></button></ui-tooltip-trigger>
          <ui-tooltip-content>${n}</ui-tooltip-content>
        </ui-tooltip>
      </li>`).join(``)}
    </ul>
  `;for(let e of r.querySelectorAll(`ui-tooltip`))e.addEventListener(`openchange`,t=>{let n=e.querySelector(`span`);t.detail.value&&n&&n.scrollWidth<=n.clientWidth&&t.preventDefault()})}export{r as mount};