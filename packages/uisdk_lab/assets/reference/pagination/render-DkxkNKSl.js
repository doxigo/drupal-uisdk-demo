import"../chunks/pagination-BWs5xKJP.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/arrow-left-DzwwkN3G.js";import{t as n}from"../chunks/arrow-right-BhN7HviK.js";function r(r){r.innerHTML=`
    <ui-pagination aria-label="Pagination" page-count="10">
      <ui-pagination-list>
        <ui-pagination-item>
          <ui-pagination-previous>
            <button aria-label="Previous page">
              ${e(t,{"aria-hidden":`true`}).outerHTML}
              <span aria-hidden="true"></span>
            </button>
          </ui-pagination-previous>
        </ui-pagination-item>
        <template>
          <ui-pagination-item>
            <ui-pagination-link>
              <button></button>
            </ui-pagination-link>
          </ui-pagination-item>
        </template>
        <ui-pagination-item>
          <ui-pagination-next>
            <button aria-label="Next page">
              <span aria-hidden="true"></span>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-pagination-next>
        </ui-pagination-item>
      </ui-pagination-list>
    </ui-pagination>
  `;let i=r.querySelector(`ui-pagination`);function a(e,t){let n=r.querySelector(`${e} button`),a=t<1||t>i.api.getPageCount();n.querySelector(`span`).hidden=a,n.querySelector(`span`).textContent=String(t),a?n.removeAttribute(`title`):n.title=`Go to page ${t}`}function o(){let e=i.page;a(`ui-pagination-previous`,e-1),a(`ui-pagination-next`,e+1);for(let t of r.querySelectorAll(`ui-pagination-link[page]`)){let n=Number(t.getAttribute(`page`));t.querySelector(`button`).textContent=n===e?`Page ${n}`:String(n)}}queueMicrotask(o),i.addEventListener(`pagechange`,()=>queueMicrotask(o))}export{r as mount};