import{a as d}from"../chunks/chunk-M6JXTHZX.js";import{W as t,a as l}from"../chunks/chunk-V4LHUZ3D.js";var o=[{label:"X position",handle:"X",defaultValue:120},{label:"Y position",handle:"Y",defaultValue:48},{label:"Width",handle:"W",defaultValue:320,min:0},{label:"Height",handle:"H",defaultValue:240,min:0}];function b(e){let n=`frame-${crypto.randomUUID()}`;e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="card" role="group" aria-labelledby="${n}">
      <h3 id="${n}">Frame</h3>
      <div data-slot="grid">
        ${o.map(({label:u,handle:i,defaultValue:a,min:r})=>`
              <ui-number-input default-value="${a}"${r===void 0?"":` min="${r}"`}>
                <ui-number-input-group>
                  <ui-number-input-scrub-area pixels-per-step="1">
                    <span aria-hidden="true">${i}</span>
                    <ui-number-input-scrub-area-cursor>
                      ${l(t,{"aria-hidden":"true"}).outerHTML}
                    </ui-number-input-scrub-area-cursor>
                  </ui-number-input-scrub-area>
                  <ui-number-input-control>
                    <input aria-label="${u}" />
                  </ui-number-input-control>
                </ui-number-input-group>
              </ui-number-input>
            `).join("")}
      </div>
    </div>
  `),e.querySelectorAll("ui-number-input").forEach((u,i)=>{u.addEventListener("valuecommit",a=>{d(e,`${o[i].label} ${a.detail.value??"empty"}`)})})}export{b as mount};
