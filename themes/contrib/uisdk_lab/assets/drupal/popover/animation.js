import{a as t}from"../chunks/chunk-M6JXTHZX.js";function n(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-popover>
      <ui-popover-trigger>
        <button>What's New</button>
      </ui-popover-trigger>
      <ui-popover-content keep-mounted>
        <ui-popover-title>What's new</ui-popover-title>
        <ui-popover-description>Comments now support threads and reactions.</ui-popover-description>
        <div data-slot="row">
          <ui-popover-close>
            <button data-variant="solid">Got It</button>
          </ui-popover-close>
        </div>
      </ui-popover-content>
    </ui-popover>
  `);let p=e.querySelector("ui-popover");p.addEventListener("openchange",o=>t(e,o.detail.value?"Opening":"Closing")),p.addEventListener("openchangecomplete",o=>t(e,o.detail.value?"Open":"Closed"))}export{n as mount};
