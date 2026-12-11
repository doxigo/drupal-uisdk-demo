import"../chunks/carousel-mGwUex21.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";var r=[1,2,3,4,5,6,7,8];function i(i){i.innerHTML=`
    <ui-carousel aria-label="Products" slides-per-page="3">
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous page">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${r.map(e=>`<ui-carousel-item><div data-slot="tile">${e}</div></ui-carousel-item>`).join(``)}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next page">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-next>
      </div>
      <div data-slot="row">
        <ui-carousel-indicator-group aria-label="Choose a page">
          ${r.map(e=>`<ui-carousel-indicator><button aria-label="Page ${e}"></button></ui-carousel-indicator>`).join(``)}
        </ui-carousel-indicator-group>
      </div>
    </ui-carousel>
  `}export{i as mount};