import"../chunks/drawer-BcETLEKq.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div data-slot="row">
      <button type="button">Photo Options</button>
      <ui-drawer>
        <ui-drawer-backdrop hidden></ui-drawer-backdrop>
        <ui-drawer-content hidden>
          <div data-slot="stack">
            <ui-drawer-title>Beach.jpg</ui-drawer-title>
            <ui-drawer-description>Taken today at 9:41.</ui-drawer-description>
          </div>
          <div data-slot="stack">
            <ui-drawer-close value="share"><button>Share</button></ui-drawer-close>
            <ui-drawer-close value="duplicate"><button>Duplicate</button></ui-drawer-close>
            <ui-drawer-close value="delete"><button>Delete</button></ui-drawer-close>
            <ui-drawer-close value="cancel"><button>Cancel</button></ui-drawer-close>
          </div>
        </ui-drawer-content>
      </ui-drawer>
    </div>
  `;let n=t.querySelector(`ui-drawer`);t.querySelector(`button`).addEventListener(`click`,async()=>{let{returnValue:r=`cancel`}=await n.api.open();e(t,r===`cancel`?`Canceled`:`Chose ${r}`)})}export{t as mount};