function initHeroOrbit(stage, t){
  const container=stage.querySelector('.orbit'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, hovering=false, focused=false, frame=0, last=0, elapsed=0, width=stage.clientWidth;
  const items=window.HERO_ORBIT.map(item=>{
    const el=document.createElement(item.link?'a':'span'), img=document.createElement('img'), label=document.createElement('span');
    el.className='orbit-item'+(item.hideMobile?' mobile-hidden':'');
    if(item.link)el.href=item.link;
    img.width=600;img.height=600;img.decoding='async';img.src=item.src;
    img.onerror=()=>{el.remove();draw()};
    label.className='orbit-label';label.setAttribute('aria-hidden','true');
    el.append(img,label);container.appendChild(el);
    el.addEventListener('mouseenter',()=>{hovering=true;update()});
    el.addEventListener('mouseleave',()=>{hovering=false;update()});
    el.addEventListener('focus',()=>{focused=true;update()});
    el.addEventListener('blur',()=>{focused=false;armed=false;update()});
    let armed=false;
    if(item.link)el.addEventListener('click',e=>{
      if(matchMedia('(hover: none)').matches&&!armed){e.preventDefault();armed=true;el.focus()}
    });
    return {item,el,img,label};
  });
  function translate(){items.forEach(({item,img,label})=>{img.alt=item.link?t(item.alt):'';label.textContent=t(item.alt)})}
  function draw(){
    const shown=items.filter(({item,el})=>el.isConnected&&!(item.hideMobile&&innerWidth<640));
    items.forEach(entry=>{
      const {item,el,img}=entry, index=shown.indexOf(entry);
      const start=reduced.matches&&index>=0?index*360/shown.length:item.angle;
      const angle=(start+(reduced.matches?0:elapsed*360/52000*item.speed))*Math.PI/180;
      const x=Math.cos(angle), y=Math.sin(angle), depth=(y+1)/2;
      const distance=Math.hypot(x*.46,y*.153)/.46, light=1-distance;
      el.style.transform=`translate(${x*width*.46}px,${y*width*.153}px)`;
      el.style.zIndex=y>0?'2':'0';
      img.style.transform=`rotate(${item.tilt}deg) scale(${item.scale*(.6+.4*depth)})`;
      img.style.opacity=.48+.52*depth;
      img.style.filter=`sepia(${light*item.glow*.4}) saturate(${1+light*item.glow*.45}) brightness(${.55+.25*depth+.4*light*item.glow}) drop-shadow(0 0 ${light*item.glow*12}px rgba(255,176,53,.8))`;
    });
  }
  function tick(now){frame=0;if(last)elapsed+=now-last;last=now;draw();frame=requestAnimationFrame(tick)}
  function update(){
    if(visible&&!document.hidden&&!hovering&&!focused&&!reduced.matches){if(!frame)frame=requestAnimationFrame(tick)}
    else{cancelAnimationFrame(frame);frame=0;last=0;draw()}
  }
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()});
  const resize=()=>{width=stage.clientWidth;draw()};
  observer.observe(stage);document.addEventListener('visibilitychange',update);
  reduced.addEventListener('change',update);window.addEventListener('resize',resize);
  translate();draw();
  return {translate,destroy(){observer.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',update);reduced.removeEventListener('change',update);window.removeEventListener('resize',resize)}};
}
