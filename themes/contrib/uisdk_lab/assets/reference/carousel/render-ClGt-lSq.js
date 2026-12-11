import"../chunks/carousel-mGwUex21.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";var r=[{name:`Dunes`},{name:`Forest`},{name:`Glacier`},{name:`Canyon`},{name:`Meadow`},{name:`Harbor`}];function i(i){i.innerHTML=`
    <ui-carousel aria-label="Photos">
      <ui-carousel-viewport>
        <ui-carousel-content>
          ${r.map((e,t)=>`<ui-carousel-item><div data-slot="tile">${e.name}<span data-slot="hint">${t+1} / ${r.length}<span hidden> · showing</span></span></div></ui-carousel-item>`).join(``)}
        </ui-carousel-content>
      </ui-carousel-viewport>
      <div data-slot="row">
        <ui-carousel-previous>
          <button>${e(t,{"aria-hidden":`true`}).outerHTML} Previous</button>
        </ui-carousel-previous>
        <ui-carousel-next>
          <button>Next ${e(n,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-next>
        <a href="https://example.com/gallery" hidden>See all photos</a>
      </div>
    </ui-carousel>
  `;let a=i.querySelector(`ui-carousel`),o=i.querySelector(`ui-carousel-next button`),s=i.querySelector(`a`),c=()=>{for(let e of a.querySelectorAll(`ui-carousel-item`))e.querySelector(`[data-slot='hint'] > span`).hidden=!e.hasAttribute(`data-active`);let e=o.hasAttribute(`data-disabled`),t=document.activeElement===o;s.hidden=!e,e&&t&&s.focus(),o.hidden=e};new MutationObserver(c).observe(a,{subtree:!0,attributeFilter:[`data-active`,`data-disabled`]}),c()}export{i as mount};