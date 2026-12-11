var o=[{side:"top",label:"Top",title:"Notifications",description:"You're all caught up."},{side:"right",label:"Right",title:"Cart",description:"2 items, $84.00."},{side:"bottom",label:"Bottom",title:"Share",description:"Send this page to your team."},{side:"left",label:"Left",title:"Menu",description:"Jump to a section of the docs."}];function a(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="row">
      ${o.map(({side:t,label:i,title:r,description:d})=>`<ui-drawer side="${t}" ${t==="left"||t==="right"?"prevent-edge-swipe":""}>
            <ui-drawer-trigger><button>${i}</button></ui-drawer-trigger>
            <ui-drawer-backdrop hidden></ui-drawer-backdrop>
            <ui-drawer-content hidden>
              <div data-slot="stack">
                <ui-drawer-title>${r}</ui-drawer-title>
                <ui-drawer-description>${d}</ui-drawer-description>
              </div>
              <ui-drawer-close><button data-variant="solid">Close</button></ui-drawer-close>
            </ui-drawer-content>
          </ui-drawer>`).join("")}
    </div>
  `)}export{a as mount};
