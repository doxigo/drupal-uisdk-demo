import"../chunks/popover-DJ9z5V6-.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-popover open-on-hover delay="200" close-delay="150">
      <ui-popover-trigger>
        <button>@kofi</button>
      </ui-popover-trigger>
      <ui-popover-content side-offset="8">
        <ui-popover-arrow></ui-popover-arrow>
        <ui-popover-title>Kofi Mensah</ui-popover-title>
        <ui-popover-description>Engineering manager, platform team.</ui-popover-description>
        <div data-slot="row">
          <button type="button" data-size="sm" data-variant="solid">Follow</button>
        </div>
      </ui-popover-content>
    </ui-popover>
  `,t.querySelector(`ui-popover-content button`).addEventListener(`click`,()=>e(t,`Followed @kofi`))}export{t as mount};