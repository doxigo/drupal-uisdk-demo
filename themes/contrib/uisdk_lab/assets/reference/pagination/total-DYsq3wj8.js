import"../chunks/pagination-BWs5xKJP.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";import{t as r}from"../chunks/ellipsis-Djn32hEO.js";import{log as i}from"../shared/log-DJU3a264.js";function a(a){a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="row">
        <p>Showing 21–40 of 95</p>
        <label data-slot="label">
          Rows per page
          <select>
            <option value="10">10</option>
            <option value="20" selected>20</option>
            <option value="50">50</option>
          </select>
        </label>
      </div>
      <ui-pagination aria-label="Pagination" total="95" page-size="20" default-page="2">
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
    </div>
  `;let o=a.querySelector(`ui-pagination`),s=a.querySelector(`select`),c=e=>{let t=Number(s.value);a.querySelector(`p`).textContent=`Showing ${(e-1)*t+1}–${Math.min(e*t,95)} of 95`};o.addEventListener(`pagechange`,e=>{c(e.detail.value),e.detail.reason!==`imperative`&&i(a,`Page ${e.detail.value}`)}),s.addEventListener(`change`,()=>{o.setAttribute(`page-size`,s.value),o.page=1,c(1),i(a,`${s.value} rows per page`)})}export{a as mount};