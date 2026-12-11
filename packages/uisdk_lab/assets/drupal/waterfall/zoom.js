import{a as s,n as m}from"../chunks/chunk-V4LHUZ3D.js";var d=[{value:"render",label:"render /dashboard",start:0,duration:1200,children:[{value:"session",label:"session",start:20,duration:80},{value:"metrics",label:"metrics",start:110,duration:640},{value:"alerts",label:"alerts",start:110,duration:260},{value:"html",label:"stream html",start:760,duration:420}]}],f=[d[0],...d[0].children],t=[0,1200];function c([e,r],i){let o=(e+r)/2,l=Math.min((r-e)*i/2,t[1]/2),a=Math.min(Math.max(t[0],o-l),t[1]-l*2);return[a,a+l*2]}function w(e){e.hasChildNodes()||(e.innerHTML=`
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
        ${f.map(n=>`
              <ui-waterfall-row value="${n.value}">
                <ui-waterfall-row-header>
                  ${n.children?`<ui-waterfall-indicator>${s(m,{"aria-hidden":"true"}).outerHTML}</ui-waterfall-indicator>`:""}
                  ${n.label}
                </ui-waterfall-row-header>
                <ui-waterfall-bar></ui-waterfall-bar>
              </ui-waterfall-row>`).join("")}
      </ui-waterfall>
    </div>
  `);let r=e.querySelector("ui-waterfall"),[i,o,l]=e.querySelectorAll("button"),a=t,u=n=>{a=n,r.range=a};r.items=d,u(t),i.addEventListener("click",()=>u(c(a,.5))),o.addEventListener("click",()=>u(c(a,2))),l.addEventListener("click",()=>u(t))}export{w as mount};
