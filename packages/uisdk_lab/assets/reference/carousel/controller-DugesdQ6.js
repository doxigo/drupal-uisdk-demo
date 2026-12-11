import"../chunks/carousel-mGwUex21.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";var r=[1,2,3,4,5];function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-carousel-previous for="featured-carousel">
          <button aria-label="Previous slide">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-next for="featured-carousel">
          <button aria-label="Next slide">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-next>
        <button type="button" data-show-last>Show the Last Slide</button>
      </div>
      <ui-carousel id="featured-carousel" aria-label="Featured" drag="false">
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${r.map(e=>`<ui-carousel-item><div data-slot="tile">${e}</div></ui-carousel-item>`).join(``)}
          </ui-carousel-content>
        </ui-carousel-viewport>
      </ui-carousel>
    </div>
  `;let a=i.querySelector(`ui-carousel`);i.querySelector(`[data-show-last]`).addEventListener(`click`,()=>a.api.setPage(5))}export{i as mount};