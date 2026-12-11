import"../chunks/waterfall-CJF_WHch.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";var n=[{value:`render`,label:`render /dashboard`,start:0,duration:1200,children:[{value:`session`,label:`session`,start:20,duration:80},{value:`metrics`,label:`metrics`,start:110,duration:640},{value:`alerts`,label:`alerts`,start:110,duration:260},{value:`html`,label:`stream html`,start:760,duration:420}]}],r=[n[0],...n[0].children],i=[0,1200];function a([e,t],n){let r=(e+t)/2,a=Math.min((t-e)*n/2,i[1]/2),o=Math.min(Math.max(i[0],r-a),i[1]-a*2);return[o,o+a*2]}function o(o){o.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Zoom In</button>
        <button type="button">Zoom Out</button>
        <button type="button">Reset</button>
      </div>
      <ui-waterfall
        aria-label="Dashboard render"
        default-expanded="render"
        default-value="metrics"
      >
        <ui-waterfall-header-row>
          <ui-waterfall-column-header>Span</ui-waterfall-column-header>
          <ui-waterfall-column-header aria-label="Timeline">
            <ui-waterfall-axis></ui-waterfall-axis>
          </ui-waterfall-column-header>
        </ui-waterfall-header-row>
        ${r.map(n=>`
              <ui-waterfall-row value="${n.value}">
                <ui-waterfall-row-header>
                  ${n.children?`<ui-waterfall-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-waterfall-indicator>`:``}
                  ${n.label}
                </ui-waterfall-row-header>
                <ui-waterfall-bar></ui-waterfall-bar>
              </ui-waterfall-row>`).join(``)}
      </ui-waterfall>
    </div>
  `;let s=o.querySelector(`ui-waterfall`),[c,l,u]=o.querySelectorAll(`button`),d=i,f=e=>{d=e,s.range=d};s.items=n,f(i),c.addEventListener(`click`,()=>f(a(d,.5))),l.addEventListener(`click`,()=>f(a(d,2))),u.addEventListener(`click`,()=>f(i))}export{o as mount};