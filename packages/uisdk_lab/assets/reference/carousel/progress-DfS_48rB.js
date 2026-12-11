import"../chunks/carousel-mGwUex21.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";import{log as r}from"../shared/log-DJU3a264.js";var i=[1,2,3,4,5];function a(a){a.innerHTML=`
    <ui-carousel aria-label="Featured">
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous slide">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${i.map(e=>`<ui-carousel-item><div data-slot="tile">${e}</div></ui-carousel-item>`).join(``)}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next slide">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-next>
      </div>
      <div data-slot="row">
        <div data-slot="bar">
          <div></div>
        </div>
      </div>
    </ui-carousel>
  `,a.querySelector(`ui-carousel`).addEventListener(`pagechangecomplete`,e=>{r(a,`Rested on slide ${e.detail.value}`)})}export{a as mount};