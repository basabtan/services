/* Optional Vesper interaction layer. One listener set per root, no dependencies. */
(() => {
  'use strict';
  const owners = new WeakMap();
  function mount(root = document.documentElement) {
    if (owners.has(root)) return owners.get(root);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, current, pending;
    const abort = new AbortController(), options = {passive:true, signal:abort.signal};
    const active = () => root.dataset.look === 'vesper' && root.dataset.motion !== 'off' && !motion.matches;
    function reset() {
      cancelAnimationFrame(frame); frame = 0; pending = null;
      if (current) {
        for (const prop of ['--fv-x','--fv-y','--fv-dx','--fv-dy']) current.style.removeProperty(prop);
      }
      current = null;
    }
    function paint() {
      frame = 0;
      if (!active() || !pending || !current) return;
      const rect = current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const fraction = n => Math.min(1, Math.max(0, n));
      const x = fraction((pending.x - rect.left) / rect.width);
      const y = fraction((pending.y - rect.top) / rect.height);
      current.style.setProperty('--fv-x', (x * 100).toFixed(2) + '%');
      current.style.setProperty('--fv-y', (y * 100).toFixed(2) + '%');
      current.style.setProperty('--fv-dx', ((x - .5) * 14).toFixed(2) + 'px');
      current.style.setProperty('--fv-dy', ((y - .5) * 10).toFixed(2) + 'px');
    }
    root.addEventListener('pointermove', e => {
      if (!active() || e.pointerType === 'touch') return;
      const next = e.target.closest('[data-refract]');
      if (current !== next) reset();
      if (!next || !root.contains(next)) return;
      current = next; pending = {x:e.clientX, y:e.clientY};
      if (!frame) frame = requestAnimationFrame(paint);
    }, options);
    root.addEventListener('pointerout', e => {
      if (current && !current.contains(e.relatedTarget)) reset();
    }, options);
    root.addEventListener('click', e => {
      if (!active()) return;
      const item = e.target.closest('[data-refract]');
      if (item && !item.hasAttribute('data-static')) item.setAttribute('data-flash','');
    }, options);
    function clear(e) {
      if (e.animationName === 'fv-flash') e.target.removeAttribute('data-flash');
    }
    root.addEventListener('animationend', clear, options);
    root.addEventListener('animationcancel', clear, options);
    motion.addEventListener('change', reset, options);
    const watch = new MutationObserver(reset);
    watch.observe(root, {attributes:true, attributeFilter:['data-look','data-motion']});
    const unmount = () => {
      abort.abort(); watch.disconnect(); reset(); owners.delete(root);
      root.querySelectorAll('[data-flash]').forEach(el => el.removeAttribute('data-flash'));
    };
    owners.set(root, unmount);
    return unmount;
  }
  // A compact trigger opens into a native modal and returns to the same anchor.
  function bindDossier(source, dialog, closeButton, beforeOpen = () => {}) {
    const originalOpacity = source.style.opacity;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    function transition(el, keyframes, duration) {
      if (reduced.matches || source.closest('[data-motion="off"]') || !el.animate) return Promise.resolve();
      return el.animate(keyframes, {duration, easing:'cubic-bezier(.2,.78,.22,1)'}).finished.catch(() => {});
    }
    let moving=false,closing=false;
    function frames(){
      const a=source.getBoundingClientRect(),b=dialog.getBoundingClientRect();
      return [{transform:"translate("+(a.left-b.left)+"px,"+(a.top-b.top)+"px) scale("+(a.width/b.width)+","+(a.height/b.height)+")",opacity:.52,borderRadius:"13px 3px"},{transform:"none",opacity:1,borderRadius:"13px 3px"}];
    }
    async function open(){
      if(dialog.open||moving)return;
      beforeOpen();
      dialog.showModal();dialog.scrollTop=0;moving=true;
      const f=frames();source.style.opacity="0";
      await transition(dialog,f,360);
      moving=false;if(closing)close();
    };
    async function close(){
      if(!dialog.open)return;
      if(moving){closing=true;return}
      moving=true;closing=false;
      await transition(dialog,frames().reverse(),270);
      source.style.opacity=originalOpacity;dialog.close();
      source.focus({preventScroll:true});moving=false;closing=false;
    }
    const signal = new AbortController();
    const options = {signal:signal.signal};
    source.addEventListener("click", open, options);
    closeButton.addEventListener("click",close,options);
    dialog.addEventListener("cancel",e=>{e.preventDefault();close()},options);
    dialog.addEventListener("click",e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
    },options);
    dialog.addEventListener('close', () => {
      source.style.opacity = originalOpacity;
      moving = closing = false;
    }, options);
    return () => {
      signal.abort();
      if (dialog.open) dialog.close();
      source.style.opacity = originalOpacity;
    };
  }
  window.FacetVesper = Object.freeze({mount, bindDossier});
})();
