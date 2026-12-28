// Original, inline SVG illustrations. The paper links and introductions do not depend on JS.
const ns = "http://www.w3.org/2000/svg";
function add(parent, name, attrs, label) {
  const el = document.createElementNS(ns, name);
  for (const [k,v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (label != null) el.textContent = label;
  return parent.appendChild(el);
}
const line = (s, x1, y1, x2, y2, stroke="#dbe1e8", width=1) =>
  add(s, "line", {x1,y1,x2,y2,stroke,"stroke-width":width});
const text = (s,x,y,string,anchor="middle",fill="#465569") =>
  add(s, "text", {x,y,fill,"text-anchor":anchor}, string);
const dot = (s,cx,cy,fill,r=5) =>
  add(s,"circle",{cx,cy,r,fill,stroke:"#fff","stroke-width":1.8});
function smooth(t) {
  t = Math.min(1,Math.max(0,t));
  return t*t*(3-2*t);
}

// arXiv:2612.01449, Fig. 1(c). Bold loss curves for noiseless online SGD.
// Ordinates in plot coordinates, descending on a log scale. Rates 0.1:0.025:1.85.
// Null = redundant vertex omitted in the vector original; join its neighbors.
const curves = [
  [9.63,19.71,27.87,34.14,38.79,42.23,44.81,46.83,48.46,49.81,50.95,51.94,52.8,53.55,54.23,54.84,55.39,55.89,56.34,56.77,57.16,57.52,57.86,58.17,58.47,58.74,59,59.25,59.47,59.68,59.88,60.07,60.25,60.41,60.56,60.71,60.83,60.95,61.06,61.16,61.24,61.32,61.38,61.43,61.46,61.49,61.5,61.5,61.48,61.44,61.39,61.32,61.22,61.11,60.97,60.8,60.59,60.35,60.07,59.74,59.35,58.89,58.36,57.73,56.96,56.05,54.93,53.54,51.73,48.99,37.92],
  [38.41,49.26,56.43,61.26,64.7,67.26,69.23,70.79,72.07,73.13,74.05,74.84,75.55,76.18,76.76,77.28,77.77,78.21,78.63,79.01,79.38,79.72,80.04,80.34,80.63,80.89,81.15,81.39,81.62,81.83,82.04,82.23,82.41,82.58,82.74,82.89,83.03,83.15,83.27,83.38,83.48,83.56,83.64,83.7,83.76,83.8,83.83,83.84,83.84,83.84,83.8,83.76,83.69,83.61,83.5,83.36,83.2,83.01,82.79,82.51,82.2,81.83,81.39,80.88,80.28,79.55,78.68,77.62,76.3,74.63,72.45],
  [67.65,76.29,82.08,86.1,88.99,91.17,92.87,94.23,95.38,96.36,97.2,97.95,98.63,99.23,99.79,100.3,100.77,101.21,101.62,102.01,102.38,102.71,103.03,103.34,103.62,103.9,104.15,104.39,104.62,104.84,105.04,105.24,105.42,105.6,105.76,105.91,106.05,106.18,106.31,106.41,106.51,106.61,106.68,106.75,106.81,106.85,106.88,106.9,106.91,106.9,106.88,106.84,106.78,106.7,106.61,106.48,106.33,106.15,105.93,105.68,105.39,105.04,104.64,104.16,103.6,102.93,102.14,101.18,100.01,98.55,96.68],
  [96.1,103.64,108.4,111.61,113.9,115.64,117.02,118.15,119.12,119.95,120.68,121.35,121.94,122.49,122.99,123.47,123.9,124.3,124.69,125.05,125.38,125.7,126.01,126.29,126.57,126.82,127.06,127.3,127.52,127.73,127.92,128.11,128.29,128.45,128.61,128.76,128.89,129.02,null,129.25,129.34,129.44,129.51,129.57,129.63,129.68,null,129.73,129.74,129.73,129.71,129.67,129.61,129.54,129.45,129.33,129.18,129.01,128.81,128.57,128.29,127.95,127.57,127.12,126.58,125.95,125.2,124.3,123.21,121.85,120.14]
];

function transfer(s) {
  const colors = ["#72ace2", "#3282cd", "#16589f", "#0c325f"];
  const x = i => 39 + 230*i/70;
  const y = v => 12 + v*.94;
  const ticks = ["10⁻⁴","10⁻⁵","10⁻⁶","10⁻⁷"];
  ticks.forEach((t,i) => {
    const yy = y((7.08663 + i*23.70067)*140/82.7287);
    line(s,39,yy,269,yy);
    text(s,33,yy+4,t,"end");
  });
  for (const tick of [.5,1,1.5]) {
    const xx=x((tick-.1)*40);
    line(s,xx,23,xx,144);
    text(s,xx,159,tick.toFixed(1));
  }
  line(s,39,144,269,144,"#8c9caf");
  line(s,39,23,39,144,"#8c9caf");
  text(s,33,12,"Loss","end");
  text(s,154,178,"Learning rate η");
  const budget = text(s,269,13,"","end","#225593");
  budget.setAttribute("font-weight",600);
  // Use the marked optima (η = 1.25, 1.30, 1.30, 1.30) before rounding the ordinates.
  const best = [46,48,48,48];
  // A guide through the *smallest* run's minimizing rate, not the limiting rate.
  const guide = line(s,x(best[0]),y(curves[0][best[0]]),x(best[0]),144,"#6a839d",1.2);
  guide.setAttribute("stroke-dasharray","3 3");
  const groups = curves.map((row,j)=>{
    const group=add(s,"g",{});
    const d=row.map((v,i)=>v===null?"":(i?"L":"M")+x(i).toFixed(2)+" "+y(v).toFixed(2)).join("");
    const path=add(group,"path",{d, stroke:colors[j], fill:"none",
      "stroke-width":2.55,"stroke-linejoin":"round","stroke-linecap":"round",pathLength:1});
    const marker=dot(group,x(best[j]),y(row[best[j]]),colors[j],5.6);
    return {group,path,marker};
  });
  return t=>{
    const step=Math.min(3,Math.floor(t*5));
    budget.textContent="Online SGD · Compute: "+["2²⁶","2²⁹","2³²","2³⁵"][step];
    const fade=1-smooth((t-.94)/.06);
    guide.setAttribute("opacity",smooth(t*11)*fade);
    groups.forEach(({group,path,marker},i)=>{
      const progress=i===0?1:smooth((t*5-i)*1.42);
      group.setAttribute("opacity",i===0?1:progress===0?0:fade);
      path.setAttribute("stroke-dasharray",progress+" 1");
      marker.setAttribute("opacity",smooth((progress-.62)*6));
    });
  };
}

// Illustrative coupling, not measured token frequencies. The key and token
// marginals are fixed; only the dependence between them changes.
function watermark(s) {
  const left=39, right=207, unit=118;
  const keys=[36,113], ends=[30,88,140], marginals=[.40,.35,.25];
  const hues=["#b74832","#307b8b"];
  text(s,left-6,15,"Key");
  text(s,right+16,15,"Next token");
  const flows=keys.map((v,i)=>marginals.map(()=>add(s,"path",{fill:hues[i],opacity:.60})));
  const marks=keys.map((v,i)=>marginals.map(()=>add(s,"rect",{x:right,width:7,fill:hues[i]})));
  keys.forEach((v,i)=>{
    add(s,"rect",{x:left-7,y:v,width:7,height:unit/2,fill:hues[i]});
    text(s,left-13,v+unit/4+4,"k"+(i?"₂":"₁"),"end",hues[i]).setAttribute("font-size",17);
  });
  ends.forEach((v,i)=>{
    const yy=v+marginals[i]*unit/2+4;
    text(s,right+15,yy,"ABC"[i],"start").setAttribute("font-weight",600);
    text(s,276,yy,Math.round(marginals[i]*100)+"%","end");
  });
  return t=>{
    const tilt=(1-Math.cos(t*2*Math.PI))/2;
    const next=ends.slice();
    keys.forEach((v,i)=>{
      let a=v;
      marginals.forEach((p,j)=>{
        const h=unit*(p/2+(i?-1:1)*tilt*[.18,-.06,-.12][j]);
        const b=next[j];
        flows[i][j].setAttribute("d","M"+left+" "+a+"C115 "+a+" 134 "+b+" "+right+" "+b+
          "v"+h+"C134 "+(b+h)+" 115 "+(a+h)+" "+left+" "+(a+h)+"Z");
        marks[i][j].setAttribute("y",b);
        marks[i][j].setAttribute("height",h);
        a+=h; next[j]+=h;
      });
    });
  };
}

// Least-squares projection onto A >= B >= C: pool the first two observations.
function ranking(s) {
  const x=[57,151,245], y=v=>41+34*(9-v), initial=[7,9,6];
  const ink="#885810";
  text(s,144,15,"Author ranking:  A ≻ B ≻ C","middle",ink).setAttribute("font-weight",600);
  for(let i=6;i<=9;i++){
    line(s,30,y(i),272,y(i));
    text(s,20,y(i)+4,i,"end");
  }
  x.forEach((a,i)=>{
    text(s,a,171,"ABC"[i]).setAttribute("font-weight",600);
    if(i<2) line(s,a,y(initial[i]),x[i+1],y(initial[i+1]),"#b9ad98",1.8)
      .setAttribute("stroke-dasharray","4 4");
  });
  x.forEach((v,i)=>dot(s,v,y(initial[i]),"#c5bba9",5));
  const path=add(s,"path",{fill:"none",stroke:ink,"stroke-width":2.6});
  const points=x.map(v=>dot(s,v,0,"#b37a20",6.8));
  return t=>{
    const f=smooth((t-.17)/.30)-smooth((t-.78)/.20);
    const score=[7+f,9-f,6];
    points.forEach((p,i)=>p.setAttribute("cy",y(score[i])));
    path.setAttribute("d",x.map((u,i)=>(i?"L":"M")+u+" "+y(score[i])).join(""));
  };
}

const reduced=matchMedia("(prefers-reduced-motion: reduce)");
function install(id, draw, duration, poster) {
  const figure=document.querySelector("#"+id+" figure");
  const button=figure.querySelector("button");
  const label=figure.querySelector("figcaption").textContent;
  const paint=draw(figure.querySelector("svg"));
  let paused=reduced.matches, visible=false, handle, last=0, elapsed=0;
  function frame(now) {
    if(!last) last=now;
    if(now-last>=1000/30){
      elapsed=(elapsed+now-last)%duration;
      last=now;
      paint(elapsed/duration);
    }
    handle=requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(handle);
    last=0;
    if(!paused && visible && !document.hidden) handle=requestAnimationFrame(frame);
    const verb=paused?"Play":"Pause";
    button.setAttribute("aria-label",verb+" animation: "+label);
    button.title=verb;
    button.classList.toggle("paused",paused);
  }
  function reset(){
    paused=reduced.matches;
    elapsed=paused?poster*duration:0;
    paint(elapsed/duration);
    sync();
  }
  button.addEventListener("click",()=>{paused=!paused;sync()});
  document.addEventListener("visibilitychange",sync);
  reduced.addEventListener("change",reset);
  reset();
  figure.hidden=false;
  new IntersectionObserver(entries=>{
    visible=entries[entries.length-1].isIntersecting;
    sync();
  }).observe(figure);
}
install("theory",transfer,8700,.84);
install("safety",watermark,6300,.50);
install("collaboration",ranking,6700,.60);
