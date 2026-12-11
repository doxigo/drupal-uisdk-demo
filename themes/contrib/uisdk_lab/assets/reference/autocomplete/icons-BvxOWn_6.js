import"../chunks/autocomplete-DGBXL9N3.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/archive-Cj6wh9Oi.js";import{t as n}from"../chunks/clock-D-QnKywR.js";import{t as r}from"../chunks/file-CvpVdIB5.js";import{t as i}from"../chunks/pencil-omwDPJMA.js";import{t as a}from"../chunks/reply-E4SCrRXY.js";import{t as o}from"../chunks/star-Dp0RqaYR.js";var s=[{value:`Starred`,icon:o},{value:`Drafts`,icon:i},{value:`Replies`,icon:a,mirror:!0},{value:`Attachments`,icon:r},{value:`Archived`,icon:t},{value:`Scheduled`,icon:n}];function c(t){t.innerHTML=`
    <ui-autocomplete>
      <ui-autocomplete-input>
        <input type="search" aria-label="Search mail" placeholder="Search mail…" />
      </ui-autocomplete-input>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No searches found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${s.map(t=>`
                <ui-autocomplete-item value="${t.value}"><ui-autocomplete-item-icon ${t.mirror?`mirror`:``}>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-autocomplete-item-icon>${t.value}</ui-autocomplete-item>
              `).join(``)}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{c as mount};