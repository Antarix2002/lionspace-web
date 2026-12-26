document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');
  const closeMobile = () => {
    if (!menuButton || !mobileNav) return;
    mobileNav.classList.add('hidden'); openIcon?.classList.remove('hidden'); closeIcon?.classList.add('hidden');
    menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Open navigation');
  };
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    mobileNav?.classList.toggle('hidden',!open); openIcon?.classList.toggle('hidden',open); closeIcon?.classList.toggle('hidden',!open);
    menuButton.setAttribute('aria-expanded',String(open)); menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMobile));
  document.querySelectorAll('[data-services-menu]').forEach(group => {
    const trigger=group.querySelector('[data-services-toggle]');
    let pinned=false;
    const setOpen=open=>{group.classList.toggle('is-open',open);trigger?.setAttribute('aria-expanded',String(open));};
    trigger?.addEventListener('click',()=>{pinned=true;setOpen(true);});
    group.addEventListener('mouseenter',()=>setOpen(true)); group.addEventListener('mouseleave',()=>{if(!pinned&&!group.contains(document.activeElement))setOpen(false);});
    group.addEventListener('focusin',()=>setOpen(true)); group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget)){pinned=false;setOpen(false);}});
    document.addEventListener('pointerdown',e=>{if(!group.contains(e.target)){pinned=false;setOpen(false);}});
    trigger?.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();setOpen(true);group.querySelector('.service-menu-panel a')?.focus();}if(e.key==='Escape'){pinned=false;setOpen(false);trigger.focus();}});
    group.querySelectorAll('.service-menu-panel a').forEach(a=>a.addEventListener('keydown',e=>{if(e.key==='Escape'){pinned=false;setOpen(false);trigger?.focus();}}));
  });
  const mobileToggle=document.querySelector('[data-mobile-services-toggle]');
  const mobileLinks=document.getElementById('mobile-services-links');
  mobileToggle?.addEventListener('click',()=>{const open=mobileToggle.getAttribute('aria-expanded')!=='true';mobileToggle.setAttribute('aria-expanded',String(open));mobileLinks?.classList.toggle('hidden',!open);});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;closeMobile();document.querySelectorAll('[data-services-menu]').forEach(g=>{g.classList.remove('is-open');g.querySelector('[data-services-toggle]')?.setAttribute('aria-expanded','false');});if(mobileToggle)mobileToggle.setAttribute('aria-expanded','false');mobileLinks?.classList.add('hidden');});
});
