import{r as e}from"../chunks/dialog-B2RJbuFd.js";import"../chunks/overlays-BYXD3B8P.js";import{log as t}from"../shared/log-DJU3a264.js";import"../chunks/alert-dialog-Dvl6ETbg.js";function n(n){n.innerHTML=`
    <button type="button">Archive Project</button>
    <ui-overlay-host></ui-overlay-host>
  `,n.querySelector(`button`).addEventListener(`click`,async()=>{let r=await e({title:`Archive this project?`,description:`It moves to Archived, and you can restore it anytime.`,confirmLabel:`Archive`});t(n,r?`Archived the project`:`Kept the project`)})}export{n as mount};