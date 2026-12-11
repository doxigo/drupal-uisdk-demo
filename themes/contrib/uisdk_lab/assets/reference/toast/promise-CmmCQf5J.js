import{t as e}from"../chunks/toast-o-oI4DEt.js";import"../chunks/toast-DF_pQH4c.js";function t(t){let n=e(),r=0;function i(){let e=++r%2==1;return new Promise((t,n)=>setTimeout(()=>e?t():n(/* @__PURE__ */ Error(`Network error`)),1500))}function a(){n.promise(i,{loading:`Saving changes…`,success:`Changes saved`,error:{title:`Couldn't save changes`,description:`Check your connection and try again.`,action:{label:`Retry`,onAction:a}}})}return t.innerHTML=`
    <button>Save Changes</button>
    <ui-toast-region>
      <template>
        <ui-toast>
          <div data-slot="stack">
            <ui-toast-title></ui-toast-title>
            <ui-toast-description></ui-toast-description>
          </div>
          <ui-toast-action><button data-variant="solid"></button></ui-toast-action>
        </ui-toast>
      </template>
    </ui-toast-region>
  `,t.querySelector(`ui-toast-region`).toaster=n,t.querySelector(`button`).addEventListener(`click`,a),()=>{n.dismiss()}}export{t as mount};