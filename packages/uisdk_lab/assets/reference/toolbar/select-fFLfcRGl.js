import"../chunks/select-BD3qzeJx.js";import"../chunks/toolbar-Bc3Fb2H9.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[[`path`,{d:`m7 15 5 5 5-5`}],[`path`,{d:`m7 9 5-5 5 5`}]],i=[[`circle`,{cx:`11`,cy:`11`,r:`8`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`}]],a=[[`circle`,{cx:`11`,cy:`11`,r:`8`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`}],[`line`,{x1:`11`,x2:`11`,y1:`8`,y2:`14`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`}]],o=[`50%`,`75%`,`100%`,`150%`,`200%`];function s(s){s.innerHTML=`
    <ui-toolbar aria-label="View">
      <ui-toolbar-button data-action="zoom-out">
        <button aria-label="Zoom out">
          ${e(i,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-toolbar-button>
      <ui-select default-value="100%">
        <ui-toolbar-button>
          <ui-select-trigger>
            <button aria-label="Zoom">
              <ui-select-value></ui-select-value>
              ${e(r,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
        </ui-toolbar-button>
        <ui-select-content>
          ${o.map(n=>`
                <ui-select-item value="${n}">
                  ${n}
                  <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join(``)}
        </ui-select-content>
      </ui-select>
      <ui-toolbar-button data-action="zoom-in">
        <button aria-label="Zoom in">
          ${e(a,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-toolbar-button>
    </ui-toolbar>
  `;let c=s.querySelector(`ui-select`),l=s.querySelector(`[data-action=zoom-out]`),u=s.querySelector(`[data-action=zoom-in]`),d=e=>{let t=o.indexOf(e);l.toggleAttribute(`disabled`,t===0),u.toggleAttribute(`disabled`,t===o.length-1),n(s,`Zoom ${e}`)},f=e=>{let t=o[o.indexOf(c.value)+e];c.value=t,d(t)};l.addEventListener(`click`,()=>f(-1)),u.addEventListener(`click`,()=>f(1)),c.addEventListener(`valuechange`,e=>{let t=e.detail.value;t&&d(t)})}export{s as mount};