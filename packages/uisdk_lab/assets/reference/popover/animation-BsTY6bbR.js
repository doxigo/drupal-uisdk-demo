import"../chunks/popover-DJ9z5V6-.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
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
  `;let n=t.querySelector(`ui-popover`);n.addEventListener(`openchange`,n=>e(t,n.detail.value?`Opening`:`Closing`)),n.addEventListener(`openchangecomplete`,n=>e(t,n.detail.value?`Open`:`Closed`))}export{t as mount};