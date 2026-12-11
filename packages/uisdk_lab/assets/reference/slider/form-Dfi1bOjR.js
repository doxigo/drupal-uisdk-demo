import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){let n=crypto.randomUUID();t.innerHTML=`
    <div data-slot="stack">
      <form id="${n}" data-slot="stack">
        <ui-field>
          <ui-slider name="price" default-value="200/800" max="1000" step="10">
            <div data-slot="row">
              <ui-field-label>Price</ui-field-label>
              <ui-slider-value></ui-slider-value>
            </div>
            <ui-slider-control>
              <ui-slider-track>
                <ui-slider-indicator></ui-slider-indicator>
                <ui-slider-thumb aria-label="Minimum price"></ui-slider-thumb>
                <ui-slider-thumb aria-label="Maximum price"></ui-slider-thumb>
              </ui-slider-track>
            </ui-slider-control>
          </ui-slider>
        </ui-field>
        <ui-field>
          <ui-slider name="rating" default-value="3" min="1" max="5">
            <div data-slot="row">
              <ui-field-label>Minimum rating</ui-field-label>
              <ui-slider-value></ui-slider-value>
            </div>
            <ui-slider-control>
              <ui-slider-track>
                <ui-slider-indicator></ui-slider-indicator>
                <ui-slider-thumb></ui-slider-thumb>
              </ui-slider-track>
            </ui-slider-control>
          </ui-slider>
        </ui-field>
      </form>
      <ui-field>
        <ui-slider name="distance" form="${n}" default-value="25" max="100" step="5">
          <div data-slot="row">
            <ui-field-label>Distance</ui-field-label>
            <ui-slider-value></ui-slider-value>
          </div>
          <ui-slider-control>
            <ui-slider-track>
              <ui-slider-indicator></ui-slider-indicator>
              <ui-slider-thumb></ui-slider-thumb>
            </ui-slider-track>
          </ui-slider-control>
        </ui-slider>
      </ui-field>
      <div data-slot="row">
        <button type="submit" form="${n}" data-variant="solid">Save</button>
        <button type="reset" form="${n}">Reset</button>
      </div>
    </div>
  `,t.querySelector(`ui-slider[name="distance"]`).format={style:`unit`,unit:`kilometer`},t.querySelector(`form`).addEventListener(`submit`,n=>{n.preventDefault();let r=[...new FormData(n.currentTarget)].map(([e,t])=>`${e}=${t}`);e(t,`Submitted ${r.join(`, `)}`)})}export{t as mount};