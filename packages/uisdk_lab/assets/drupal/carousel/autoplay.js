import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as o,m as t,n as i}from"../chunks/chunk-V4LHUZ3D.js";var l=[{name:"Dunes"},{name:"Forest"},{name:"Glacier"},{name:"Canyon"},{name:"Meadow"},{name:"Harbor"}];function s(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-carousel aria-label="Photos" default-playing interval="4000">
      <div data-slot="controls">
        <ui-carousel-play-toggle>
          <button><span data-show="playing">Pause</span><span data-show="stopped">Play</span></button>
        </ui-carousel-play-toggle>
      </div>
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous slide">${o(t,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${l.map(a=>`<ui-carousel-item><div data-slot="tile">${a.name}</div></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next slide">${o(i,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
      </div>
    </ui-carousel>
  `),e.querySelector("ui-carousel").addEventListener("playingchange",a=>{u(e,`${a.detail.value?"Playing":"Stopped"} (${a.detail.reason})`)})}export{s as mount};
