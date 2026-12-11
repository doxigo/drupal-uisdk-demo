import{a as n,m as l,n as c}from"../chunks/chunk-V4LHUZ3D.js";var d=[{name:"Dunes"},{name:"Forest"},{name:"Glacier"},{name:"Canyon"},{name:"Meadow"},{name:"Harbor"}];function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-carousel aria-label="Photos">
      <ui-carousel-viewport>
        <ui-carousel-content>
          ${d.map((t,o)=>`<ui-carousel-item><div data-slot="tile">${t.name}<span data-slot="hint">${o+1} / ${d.length}<span hidden> \xB7 showing</span></span></div></ui-carousel-item>`).join("")}
        </ui-carousel-content>
      </ui-carousel-viewport>
      <div data-slot="row">
        <ui-carousel-previous>
          <button>${n(l,{"aria-hidden":"true"}).outerHTML} Previous</button>
        </ui-carousel-previous>
        <ui-carousel-next>
          <button>Next ${n(c,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
        <a href="https://example.com/gallery" hidden>See all photos</a>
      </div>
    </ui-carousel>
  `);let i=e.querySelector("ui-carousel"),a=e.querySelector("ui-carousel-next button"),u=e.querySelector("a"),r=()=>{for(let s of i.querySelectorAll("ui-carousel-item"))s.querySelector("[data-slot='hint'] > span").hidden=!s.hasAttribute("data-active");let t=a.hasAttribute("data-disabled"),o=document.activeElement===a;u.hidden=!t,t&&o&&u.focus(),a.hidden=t};new MutationObserver(r).observe(i,{subtree:!0,attributeFilter:["data-active","data-disabled"]}),r()}export{m as mount};
