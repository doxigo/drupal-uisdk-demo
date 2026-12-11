import{a as o,d as g,e as l}from"../chunks/chunk-V4LHUZ3D.js";function c(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-pagination aria-label="Pagination" page-count="10">
      <ui-pagination-list>
        <ui-pagination-item>
          <ui-pagination-previous>
            <button aria-label="Previous page">
              ${o(g,{"aria-hidden":"true"}).outerHTML}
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
              ${o(l,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-pagination-next>
        </ui-pagination-item>
      </ui-pagination-list>
    </ui-pagination>
  `);let a=n.querySelector("ui-pagination");function u(e,i){let t=n.querySelector(`${e} button`),p=i<1||i>a.api.getPageCount();t.querySelector("span").hidden=p,t.querySelector("span").textContent=String(i),p?t.removeAttribute("title"):t.title=`Go to page ${i}`}function r(){let e=a.page;u("ui-pagination-previous",e-1),u("ui-pagination-next",e+1);for(let i of n.querySelectorAll("ui-pagination-link[page]")){let t=Number(i.getAttribute("page"));i.querySelector("button").textContent=t===e?`Page ${t}`:String(t)}}queueMicrotask(r),a.addEventListener("pagechange",()=>queueMicrotask(r))}export{c as mount};
