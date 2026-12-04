/* Original drawing of a Minneapolis-style skyline, river, and arched bridge.
   Not copied from a photo, logo, or map. */
(function(){
const SVG='<svg class="mn-sky" viewBox="0 0 360 110" role="img" aria-label="Minneapolis skyline, the Mississippi River, and an arched bridge"><rect width="360" height="110" fill="#e5f2f3"/><path fill="#c5e3e6" d="M0 72h360v38H0z"/><path fill="#8fbfc6" d="M0 84c28-7 54 5 86-1s58-9 92 1 62 7 96-2 48 4 86-3v31H0z"/><path fill="#1f4f5c" d="M8 86V62h14v24zm16 0V50h8v-9h5v9h9v36zm24 0V58h20v28zm22 0V42h7v-11h4v11h8v44zm22 0V64h16v22zm18 0V48h12v38zm14 0V34h8v-14h5v14h8v52zm24 0V56h24v30zm26 0V46h11v40zm14 0V60h18v26zm20 0V52h13v34zm16 0V68h20v18zm22 0V58h12v28z"/><rect x="46" y="38" width="3" height="8" fill="#0a5"/><path fill="none" stroke="#12343d" stroke-width="2.4" stroke-linecap="round" d="M148 90h96M152 90a14 14 0 0 1 28 0M184 90a14 14 0 0 1 28 0M216 90a14 14 0 0 1 28 0"/><path fill="#12343d" d="M150 88h4v10h-4zm30 0h4v10h-4zm30 0h4v10h-4zm30 0h4v10h-4z"/></svg>';
window.skylineBar=function(){return '<div class="skyline-bar" aria-hidden="true">'+SVG+'</div>';};
const page=document.getElementById('page-sky');
if(page) page.innerHTML=SVG;
const wash=document.createElement('div');
wash.id='bg-wash';
wash.setAttribute('aria-hidden','true');
wash.innerHTML=SVG;
document.body.appendChild(wash);
})();
