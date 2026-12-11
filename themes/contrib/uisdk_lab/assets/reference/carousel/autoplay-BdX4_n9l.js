import"../chunks/carousel-mGwUex21.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";import{log as r}from"../shared/log-DJU3a264.js";var i=[{name:`Dunes`},{name:`Forest`},{name:`Glacier`},{name:`Canyon`},{name:`Meadow`},{name:`Harbor`}];function a(a){a.innerHTML=`
    <ui-carousel aria-label="Photos" default-playing interval="4000">
      <div data-slot="controls">
        <ui-carousel-play-toggle>
          <button><span data-show="playing">Pause</span><span data-show="stopped">Play</span></button>
        </ui-carousel-play-toggle>
      </div>
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous slide">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${i.map(e=>`<ui-carousel-item><div data-slot="tile">${e.name}</div></ui-carousel-item>`).join(``)}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next slide">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-carousel-next>
      </div>
    </ui-carousel>
  `,a.querySelector(`ui-carousel`).addEventListener(`playingchange`,e=>{r(a,`${e.detail.value?`Playing`:`Stopped`} (${e.detail.reason})`)})}export{a as mount};