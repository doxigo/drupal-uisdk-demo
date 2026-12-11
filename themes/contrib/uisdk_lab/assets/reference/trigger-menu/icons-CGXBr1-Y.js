import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/clock-D-QnKywR.js";import{t as n}from"../chunks/reply-E4SCrRXY.js";import{t as r}from"../chunks/search-Dnq0diJq.js";import{t as i}from"../chunks/share-CaET65y1.js";import{t as a}from"../chunks/trash-CGsQOX3d.js";var o=[{value:`reply`,icon:n,mirror:!0},{value:`remind`,icon:t},{value:`search`,icon:r},{value:`share`,icon:i},{value:`clear`,icon:a}];function s(t){t.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type / for commands…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list>
          ${o.map(t=>`
                <ui-trigger-menu-item value="${t.value}">
                  <ui-trigger-menu-item-icon${t.mirror?` mirror`:``}>
                    ${e(t.icon,{"aria-hidden":`true`}).outerHTML}
                  </ui-trigger-menu-item-icon>
                  ${t.value}
                </ui-trigger-menu-item>`).join(``)}
        </ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `,t.querySelector(`ui-trigger-menu`).triggers=[{char:`/`,boundary:`start`,type:`command`}]}export{s as mount};