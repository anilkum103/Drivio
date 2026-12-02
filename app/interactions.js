export function initializeInteractions(root) {
  const controller = new AbortController();
  const menuTimers = new Set();
  const listen = (target, event, handler) => target.addEventListener(event, handler, { signal: controller.signal });
  let disposed = false;
  const $all = selector => [...root.querySelectorAll(selector)];
  function setTheme(value) {
    const dark = value === 'dark' || value === 'system' && matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark-theme', dark);
    document.documentElement.classList.toggle('light-theme', !dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    localStorage.setItem('local-theme', value);
    $all('[data-theme-switcher]').forEach(el => {
      const active = el.getAttribute('aria-label').includes(value);
      el.setAttribute('aria-checked', String(active));el.dataset.active = String(active);
    });
    $all('input[type="radio"]').forEach(el => el.checked = el.value === value);
  }
  setTheme(localStorage.getItem('local-theme') || 'system');
  listen(matchMedia('(prefers-color-scheme: dark)'), 'change', () => setTheme(localStorage.getItem('local-theme') || 'system'));
  $all('[data-theme-switcher]').forEach(el => listen(el, 'click', () => setTheme(el.getAttribute('aria-label').split(' ')[2])));
  $all('input[type="radio"]').forEach(el => listen(el, 'change', () => setTheme(el.value)));

  listen(document, 'click', event => {
    $all('.site-solutions[open]').forEach(menu => { if (!menu.contains(event.target)) menu.removeAttribute('open'); });
  });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $all('.site-solutions').forEach(menu => {
      let closeTimer;
      const cancelClose = () => {
        clearTimeout(closeTimer);
        menuTimers.delete(closeTimer);
      };
      const scheduleClose = () => {
        cancelClose();
        closeTimer = setTimeout(() => {
          menuTimers.delete(closeTimer);
          if (!menu.matches(':hover') && !menu.contains(document.activeElement)) menu.open = false;
        }, 220);
        menuTimers.add(closeTimer);
      };
      listen(menu, 'mouseenter', () => { cancelClose(); menu.open = true; });
      listen(menu, 'mouseleave', scheduleClose);
      listen(menu, 'focusin', cancelClose);
      listen(menu, 'focusout', scheduleClose);
    });
  }
  listen(document, 'keydown', event => {
    if (event.key === 'Escape') $all('.site-solutions[open]').forEach(menu => { menu.removeAttribute('open'); menu.querySelector('summary').focus(); });
  });
  const dialog = document.createElement('dialog');
  dialog.className = 'local-dialog';
  root.append(dialog);
  function openDialog(title, content) {
    dialog.innerHTML = `<div class="local-dialog-heading"><h2>${title}</h2><button type="button" aria-label="Close dialog">✕</button></div>${content}`;
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.showModal();
  }
  listen(dialog, 'click', event => { if(event.target === dialog) { const r=dialog.getBoundingClientRect(); if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close(); } });
  const pages = [
    ['Home', '/'], ['About Drivio', '/about-us'], ['Our Work', '/work'],
    ['Web Design', '/web-design'], ['Contact Drivio', '/contact-us']
  ];
  function search() {
    openDialog('Search Drivio', '<input class="local-search" type="search" placeholder="Search Drivio…" aria-label="Search Drivio" autocomplete="off"><div class="local-results"></div><p class="local-muted">Explore Drivio services, projects, and our team.</p>');
    const input=dialog.querySelector('input'),results=dialog.querySelector('.local-results');
    const render=()=>{
      results.replaceChildren();
      for(const [title,path] of pages.filter(([title])=>title.toLowerCase().includes(input.value.toLowerCase()))) {
        const a=document.createElement('a');a.href=path;a.textContent=title+' →';results.append(a);
      }
      if(!results.children.length) results.textContent='No results found. Try “routing”, “data”, or “CSS”.';
    };
    listen(input, 'input',render);render();input.focus();
  }
  $all('button').filter(el=>/search/i.test(el.textContent+' '+el.getAttribute('aria-label'))).forEach(el=>listen(el, 'click',search));
  listen(document, 'keydown',e=>{
    if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();}
    if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();if(dialog.open)dialog.close();else search();}
  });
  $all('button[aria-label*="Copy npx"]').forEach(el=>listen(el, 'click',async()=>{
    try {
      await navigator.clipboard.writeText('npx create-next-app@latest');
      const label=el.querySelector('div');label.textContent='Copied to clipboard!';
      const icons=el.querySelectorAll('svg');icons[0]?.setAttribute('data-open','false');icons[1]?.setAttribute('data-open','true');
      setTimeout(()=>{if(disposed)return;label.textContent='▲ ~ npx create-next-app@latest';icons[0]?.setAttribute('data-open','true');icons[1]?.setAttribute('data-open','false');},2000);
    } catch {openDialog('Create a Next.js app','<p>Copy this command into your terminal:</p><pre>npx create-next-app@latest</pre>');}
  }));
  $all('button[aria-label]').filter(el=>el.getAttribute('aria-label').toLowerCase()==='open menu').forEach(el=>listen(el, 'click',()=>{
    openDialog('Menu', '<nav class="local-results"><a href="/">Home</a><a href="/about-us">About us</a><details class="site-solutions"><summary>Solutions</summary><div class="site-mobile-submenu"><a href="/solutions/social-media">Social media</a><a href="/solutions/development">Development</a></div></details><a href="/work">Work</a><a href="/contact-us">Contact us</a></nav>');
  }));
  $all('button[aria-label]').filter(el=>el.getAttribute('aria-label').toLowerCase()==='open menu').forEach(el=>listen(el, 'click',()=>{
    const submenu = dialog.querySelector('.site-mobile-submenu');
    if (submenu) submenu.innerHTML = '<h3>Design &amp; Build</h3><a href="/web-design">Web Design</a><a href="/services/webflow-development-agency">Web Development</a><a href="/website-redesign">Website Redesign</a><a href="/services/cro-agency">Conversion Rate Optimization</a><h3>Brand &amp; Positioning</h3><a href="/b2b-copywriting-services">B2B Copywriting</a><a href="/services/b2b-branding">B2B Branding</a><a href="/services/fintech-branding-agency">Fintech Branding</a><a href="/services/saas-branding-agency">SaaS Branding</a>';
  }));
  $all('button').filter(el=>el.textContent==='Cookie Preferences').forEach(el=>listen(el, 'click',()=>{
    openDialog('Cookie preferences','<p>This local website does not use analytics or marketing cookies. Your display theme is saved on this device.</p><button class="local-action" type="button">Done</button>');
    dialog.querySelector('.local-action').onclick=()=>dialog.close();
  }));
  $all('form:not(.contact-form)').forEach(form=>listen(form, 'submit',event=>{
    event.preventDefault();
    if(form.reportValidity()) openDialog('Drivio newsletter','<p>Newsletter registration is not available yet. Contact our team to stay in touch.</p><a class="local-action" href="/contact-us">Contact Drivio</a>');
  }));
  $all('img').forEach(img=>{const clear=()=>{if(img.naturalWidth)img.style.backgroundImage='none';};listen(img, 'load',clear);if(img.complete)clear();});
  return () => {
    disposed = true;
    controller.abort();
    menuTimers.forEach(clearTimeout);
    if (dialog.open) dialog.close();
    dialog.remove();
  };
}
