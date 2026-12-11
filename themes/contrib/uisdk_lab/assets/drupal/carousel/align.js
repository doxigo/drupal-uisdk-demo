import{a as t,k as i,l,m as u,n as r}from"../chunks/chunk-V4LHUZ3D.js";var o=[{name:"Dunes"},{name:"Forest"},{name:"Glacier"},{name:"Canyon"},{name:"Meadow"},{name:"Harbor"}],s=[{value:"start",label:"Start"},{value:"center",label:"Center"},{value:"end",label:"End"}];function d(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="center">
          <ui-select-label>Align</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${t(l,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${s.map(e=>`
                  <ui-select-item value="${e.value}">
                    ${e.label}
                    <ui-select-item-indicator>${t(i,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-carousel aria-label="Photos" align="center" default-page="2">
        <div data-slot="row">
          <ui-carousel-previous>
            <button aria-label="Previous slide">${t(u,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-carousel-previous>
          <ui-carousel-viewport>
            <ui-carousel-content>
              ${o.map(e=>`<ui-carousel-item><div data-slot="tile">${e.name}</div></ui-carousel-item>`).join("")}
            </ui-carousel-content>
          </ui-carousel-viewport>
          <ui-carousel-next>
            <button aria-label="Next slide">${t(r,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-carousel-next>
        </div>
      </ui-carousel>
    </div>
  `);let n=a.querySelector("ui-carousel");a.querySelector("ui-select").addEventListener("valuechange",e=>{e.detail.value&&n.setAttribute("align",String(e.detail.value))})}export{d as mount};
