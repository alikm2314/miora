// Each pane gets a normal map matching its own rounded silhouette. The displacement
// applies only to the backdrop. Text and controls stay sharp and selectable.
const glass = (() => {
  const defs = document.getElementById('lenses')
  const filters = new Map()
  let sequence = 0
  const canBend = window.chrome && CSS.supports('backdrop-filter','url(#lens) blur(1px)')
  if (!canBend || !window.ResizeObserver) return {sync(){}}

  function normals(width,height,radius) {
    const scale = Math.min(1,400/Math.max(width,height))
    const canvas = document.createElement('canvas')
    const w = canvas.width = Math.max(1, Math.round(width*scale))
    const h = canvas.height = Math.max(1, Math.round(height*scale))
    const r = Math.min(radius*scale,w/2,h/2)
    const bevel = Math.min(23*scale, r*.63)
    const ctx = canvas.getContext('2d')
    const map = ctx.createImageData(w,h)
    for (let y=0; y<h; y++) {
      for (let x=0; x<w; x++) {
        const u=x+.5-w/2, v=y+.5-h/2
        const dx=Math.max(0, Math.abs(u)-w/2+r)*Math.sign(u)
        const dy=Math.max(0, Math.abs(v)-h/2+r)*Math.sign(v)
        const dist=Math.hypot(dx,dy)
        const t=Math.max(0,Math.min(1,(r-dist)/bevel))
        const bend=dist ? 122*Math.pow(1-t,1.8)/dist : 0
        const i=(y*w+x)*4
        map.data[i]=127.5-dx*bend
        map.data[i+1]=127.5-dy*bend
        map.data[i+3]=255
      }
    }
    ctx.putImageData(map,0,0)
    return canvas.toDataURL()
  }

  const resize = new ResizeObserver(entries=>{
    for (const {target:el,contentRect} of entries) {
      if (!contentRect.width || !filters.has(el)) continue
      const w=el.offsetWidth,h=el.offsetHeight
      const radius=parseFloat(getComputedStyle(el).borderTopLeftRadius)
      const filter=filters.get(el)
      const key=[w,h,radius].join(':')
      if (key===filter.dataset.shape) continue
      filter.dataset.shape=key
      const amount=Math.min(44,Math.min(w,h)*.38)
      const url=normals(w,h,radius)
      filter.innerHTML=`<feImage width="100%" height="100%" href="${url}" preserveAspectRatio="none" result="map"/>
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${amount}" xChannelSelector="R" yChannelSelector="G"/>`
      el.style.setProperty('--lens','url(#'+filter.id+')')
    }
  })
  return {sync(){
    for (const [el,filter] of filters) {
      if (!el.isConnected || !el.matches('.glass')) {
        resize.unobserve(el)
        filter.remove()
        filters.delete(el)
        el.style.removeProperty('--lens')
      }
    }
    document.querySelectorAll('.glass').forEach(el=>{
      if(filters.has(el))return
      const filter=document.createElementNS('http://www.w3.org/2000/svg','filter')
      filter.id='pane-'+sequence++
      filter.setAttribute('color-interpolation-filters','sRGB')
      for(const k of ['x','y'])filter.setAttribute(k,'0')
      for(const k of ['width','height'])filter.setAttribute(k,'100%')
      defs.append(filter)
      filters.set(el,filter)
      resize.observe(el)
    })
  }}
})()

// Move only the rim highlight, independently of the backdrop and its contents.
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  let active,raf
  document.addEventListener('pointermove',e=>{
    const el=e.target.closest('.glass')
    if(el!==active){
      if(active)active.style.removeProperty('--rim')
      active=el
    }
    cancelAnimationFrame(raf)
    if(!el)return
    raf=requestAnimationFrame(()=>{
      const rect=el.getBoundingClientRect()
      const x=(e.clientX-rect.left)/rect.width
      const y=(e.clientY-rect.top)/rect.height
      el.style.setProperty('--rim','radial-gradient(ellipse 45% 80% at '+x*100+'% '+y*100+'%,#ffffffed,transparent)')
    })
  },{passive:true})
}
