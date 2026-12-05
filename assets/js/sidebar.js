const MENU_LIST = [
  { id: 'home',   label: 'Beranda',       file: 'index.html',        active: true,  group: 'Utama' },
  { id: 'menu-1', label: '1. Wafer HBS',  file: 'pages/menu-1.html', active: true,  group: 'Kalkulator' },
  { id: 'menu-2', label: '2. Menu 2',     file: 'pages/menu-2.html', active: false, group: 'Kalkulator' },
  { id: 'menu-3', label: '3. Menu 3',     file: 'pages/menu-3.html', active: false, group: 'Kalkulator' },
  { id: 'menu-4', label: '4. Menu 4',     file: 'pages/menu-4.html', active: false, group: 'Kalkulator' },
  { id: 'menu-5', label: '5. Menu 5',     file: 'pages/menu-5.html', active: false, group: 'Kalkulator' },
  { id: 'menu-6', label: '6. Menu 6',     file: 'pages/menu-6.html', active: false, group: 'Kalkulator' },
  { id: 'menu-7', label: '7. Menu 7',     file: 'pages/menu-7.html', active: false, group: 'Kalkulator' },
  { id: 'menu-8', label: '8. Menu 8',     file: 'pages/menu-8.html', active: false, group: 'Kalkulator' },
  { id: 'menu-9', label: '9. Menu 9',     file: 'pages/menu-9.html', active: false, group: 'Kalkulator' },
];

function renderSidebar() {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  const currentId = container.dataset.active || 'home';
  const isSubPage = window.location.pathname.includes('/pages/');
  const prefix = isSubPage ? '../' : '';

  const calcItems = MENU_LIST.filter((m) => m.group === 'Kalkulator');
  const activeCount = calcItems.filter((m) => m.active).length;
  const totalCount = calcItems.length;
  const progressPct = Math.round((activeCount / totalCount) * 100);

  const renderGroup = (groupName) => {
    const items = MENU_LIST.filter((m) => m.group === groupName);
    const listHtml = items.map((item) => {
      const isCurrent = item.id === currentId;
      const href = item.active ? `${prefix}${item.file}` : '#';
      const icon = item.id === 'home'
        ? `<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"/></svg>`
        : `<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75"><rect x="4" y="3" width="16" height="18" rx="2"/><path stroke-linecap="round" d="M8 7h8M8 11h2M12 11h4M8 15h2M12 15h4"/></svg>`;

      if (!item.active) {
        return `
          <div data-menu-label="${item.label.toLowerCase()}" class="menu-nav-item flex items-center justify-between px-3 py-2 rounded-xl text-[13px] text-neutral-400 cursor-not-allowed select-none">
            <span class="flex items-center gap-2.5 truncate">
              ${icon}
              <span class="truncate">${item.label}</span>
            </span>
            <span class="text-[10px] font-medium bg-neutral-100 text-neutral-400 px-1.5 py-0.5 rounded-full">Soon</span>
          </div>`;
      }

      const activeClass = isCurrent
        ? 'bg-neutral-950 text-white font-medium shadow-sm'
        : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 font-medium';

      return `
        <a href="${href}" data-menu-label="${item.label.toLowerCase()}" class="menu-nav-item flex items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-all duration-150 ${activeClass}">
          <span class="flex items-center gap-2.5 truncate">
            ${icon}
            <span class="truncate">${item.label}</span>
          </span>
          ${isCurrent ? '<span class="w-1.5 h-1.5 rounded-full bg-white"></span>' : ''}
        </a>`;
    }).join('');

    return `
      <div class="space-y-1">
        <p class="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">${groupName}</p>
        ${listHtml}
      </div>`;
  };

  container.innerHTML = `
    <!-- Header Mobile -->
    <div class="lg:hidden sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-neutral-200 px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="w-6 h-6 rounded-lg bg-neutral-950 text-white text-xs font-bold flex items-center justify-center">R</span>
        <span class="font-semibold text-sm tracking-tight text-neutral-950">Dashboard Kerja</span>
      </div>
      <button id="menuToggleBtn" class="px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-xs font-medium text-neutral-800 hover:bg-neutral-100 active:scale-95 transition">
        Menu
      </button>
    </div>

    <!-- Tombol Melayang untuk Buka Sidebar (Desktop saat di-hide) -->
    <button id="desktopShowBtn" title="Tampilkan Sidebar"
      class="hidden fixed top-4 left-4 z-40 items-center gap-2 px-3 py-2 rounded-full bg-white border border-neutral-200 shadow-sm text-xs font-medium text-neutral-800 hover:border-neutral-950 hover:text-neutral-950 transition-all">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
        <rect x="3" y="4" width="18" height="16" rx="2"/><path stroke-linecap="round" d="M9 4v16"/>
      </svg>
      <span>Menu</span>
    </button>

    <!-- Overlay Mobile -->
    <div id="sidebarOverlay" class="fixed inset-0 bg-neutral-950/30 backdrop-blur-[2px] z-40 hidden lg:hidden"></div>

    <!-- Sidebar -->
    <aside id="sidebarDrawer" class="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-neutral-200 flex flex-col transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
      <div class="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-7 h-7 rounded-lg bg-neutral-950 text-white text-xs font-bold flex items-center justify-center">R</div>
          <div>
            <p class="text-sm font-semibold tracking-tight text-neutral-950 leading-tight">Dashboard Kerja</p>
            <p class="text-[11px] text-neutral-400">R&amp;D Calculator Suite</p>
          </div>
        </div>
        <!-- Tombol Hide (Desktop) -->
        <button id="desktopHideBtn" title="Sembunyikan Sidebar"
          class="hidden lg:flex w-7 h-7 rounded-lg hover:bg-neutral-100 text-neutral-400 hover:text-neutral-950 items-center justify-center transition">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <rect x="3" y="4" width="18" height="16" rx="2"/><path stroke-linecap="round" d="M9 4v16M15 10l-2 2 2 2"/>
          </svg>
        </button>
        <!-- Tombol Close (Mobile) -->
        <button id="menuCloseBtn" class="lg:hidden w-7 h-7 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-neutral-950 flex items-center justify-center text-base transition">&times;</button>
      </div>

      <!-- Filter Search Interaktif -->
      <div class="px-3 pt-3 pb-1">
        <div class="relative">
          <svg class="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M20 20l-3.5-3.5"/>
          </svg>
          <input id="sidebarSearch" type="text" placeholder="Cari modul..." autocomplete="off"
            class="w-full pl-8 pr-3 py-1.5 rounded-xl bg-neutral-100/80 border border-transparent text-xs text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:border-neutral-950 focus:outline-none transition" />
        </div>
      </div>

      <nav class="flex-1 p-3 space-y-3 overflow-y-auto sidebar-scroll">
        ${renderGroup('Utama')}
        ${renderGroup('Kalkulator')}
      </nav>

      <!-- Footer Progress Card -->
      <div class="p-3 border-t border-neutral-100">
        <div class="rounded-xl bg-neutral-50 border border-neutral-200/80 p-3 space-y-2">
          <div class="flex items-center justify-between text-[11px]">
            <span class="font-medium text-neutral-700">Modul Aktif</span>
            <span class="font-semibold text-neutral-950 tabular-nums">${activeCount} / ${totalCount}</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-neutral-200 overflow-hidden">
            <div class="h-full bg-neutral-950 rounded-full transition-all duration-300" style="width: ${progressPct}%"></div>
          </div>
        </div>
      </div>
    </aside>
  `;

  // Drawer mobile
  const drawer = document.getElementById('sidebarDrawer');
  const overlay = document.getElementById('sidebarOverlay');
  const toggleDrawer = (open) => {
    drawer.classList.toggle('-translate-x-full', !open);
    overlay.classList.toggle('hidden', !open);
  };

  document.getElementById('menuToggleBtn')?.addEventListener('click', () => toggleDrawer(true));
  document.getElementById('menuCloseBtn')?.addEventListener('click', () => toggleDrawer(false));
  overlay?.addEventListener('click', () => toggleDrawer(false));

  // Hide / Show Sidebar Desktop (otomatis geser konten tanpa edit HTML)
  const mainWrapper = container.nextElementSibling;
  const desktopShowBtn = document.getElementById('desktopShowBtn');
  const desktopHideBtn = document.getElementById('desktopHideBtn');

  if (mainWrapper) {
    mainWrapper.classList.add('transition-[padding]', 'duration-200');
  }

  const setDesktopHidden = (hidden) => {
    drawer.classList.toggle('lg:-translate-x-full', hidden);
    drawer.classList.toggle('lg:translate-x-0', !hidden);

    if (mainWrapper) {
      mainWrapper.classList.toggle('lg:pl-64', !hidden);
    }

    if (desktopShowBtn) {
      desktopShowBtn.classList.toggle('lg:flex', hidden);
    }

    localStorage.setItem('sidebarHidden', hidden ? 'true' : 'false');
  };

  // Terapkan status terakhir saat halaman dibuka
  if (localStorage.getItem('sidebarHidden') === 'true') {
    setDesktopHidden(true);
  }

  desktopHideBtn?.addEventListener('click', () => setDesktopHidden(true));
  desktopShowBtn?.addEventListener('click', () => setDesktopHidden(false));

  // Live filter modul
  const searchInput = document.getElementById('sidebarSearch');
  searchInput?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('.menu-nav-item').forEach((el) => {
      const label = el.dataset.menuLabel || '';
      el.classList.toggle('hidden', q !== '' && !label.includes(q));
    });
  });
}

renderSidebar();
