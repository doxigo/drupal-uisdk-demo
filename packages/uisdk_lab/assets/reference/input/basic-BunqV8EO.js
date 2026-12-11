import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/x-B0bUUmIE.js";import"../chunks/input-DcMxCt4y.js";import{log as n}from"../shared/log-DJU3a264.js";function r(r){r.innerHTML=`
    <ui-field name="website">
      <ui-field-label>Website</ui-field-label>
      <ui-input-group>
        <span>https://</span>
        <ui-input>
          <input placeholder="example.com" value="hollisgrant.com" />
        </ui-input>
        <ui-input-clear>
          <button type="button" aria-label="Clear website">
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-input-clear>
      </ui-input-group>
      <ui-field-description>Shown on your public profile.</ui-field-description>
    </ui-field>
  `,r.querySelector(`ui-input`).addEventListener(`valuechange`,e=>{let{value:t,reason:i}=e.detail;n(r,`${t?`“${t}”`:`Empty`} (${i})`)})}export{r as mount};