import"../chunks/pagination-BWs5xKJP.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";import{t as r}from"../chunks/ellipsis-Djn32hEO.js";import{log as i}from"../shared/log-DJU3a264.js";function a(a){a.innerHTML=`
    <ui-pagination aria-label="Pagination" page-count="10">
      <ui-pagination-list>
        <ui-pagination-item>
          <ui-pagination-previous>
            <button data-variant="ghost">
              ${e(t,{"aria-hidden":`true`}).outerHTML}
              <span data-slot="visually-hidden">Previous</span>
            </button>
          </ui-pagination-previous>
        </ui-pagination-item>
        <template>
          <ui-pagination-item>
            <ui-pagination-link>
              <button data-variant="ghost"></button>
            </ui-pagination-link>
          </ui-pagination-item>
        </template>
        <template data-ellipsis>
          <ui-pagination-item>
            <ui-pagination-ellipsis>${e(r,{"aria-hidden":`true`}).outerHTML}</ui-pagination-ellipsis>
          </ui-pagination-item>
        </template>
        <ui-pagination-item>
          <ui-pagination-next>
            <button data-variant="ghost">
              <span data-slot="visually-hidden">Next</span>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-pagination-next>
        </ui-pagination-item>
      </ui-pagination-list>
    </ui-pagination>
  `,a.querySelector(`ui-pagination`).addEventListener(`pagechange`,e=>{let{value:t,reason:n}=e.detail;i(a,`Page ${t} (${n})`)})}export{a as mount};