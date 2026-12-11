var e=[{side:"top",label:"Top"},{side:"left",label:"Left"},{side:"right",label:"Right"},{side:"bottom",label:"Bottom"}];function l(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="grid">
      ${e.map(({side:i,label:o})=>`
            <ui-tooltip>
              <ui-tooltip-trigger><button>${o}</button></ui-tooltip-trigger>
              <ui-tooltip-content side="${i}">Add to library</ui-tooltip-content>
            </ui-tooltip>
          `).join("")}
    </div>
  `)}export{l as mount};
