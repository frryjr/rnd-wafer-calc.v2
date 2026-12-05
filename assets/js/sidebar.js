const MENU_LIST = [
  { id: 'home',   label: 'Beranda',       file: 'index.html',        active: true },
  { id: 'menu-1', label: '1. Wafer HBS',  file: 'pages/menu-1.html', active: true },
  { id: 'menu-2', label: '2. Menu 2',     file: 'pages/menu-2.html', active: false },
  { id: 'menu-3', label: '3. Menu 3',     file: 'pages/menu-3.html', active: false },
  { id: 'menu-4', label: '4. Menu 4',     file: 'pages/menu-4.html', active: false },
  { id: 'menu-5', label: '5. Menu 5',     file: 'pages/menu-5.html', active: false },
  { id: 'menu-6', label: '6. Menu 6',     file: 'pages/menu-6.html', active: false },
  { id: 'menu-7', label: '7. Menu 7',     file: 'pages/menu-7.html', active: false },
  { id: 'menu-8', label: '8. Menu 8',     file: 'pages/menu-8.html', active: false },
  { id: 'menu-9', label: '9. Menu 9',     file: 'pages/menu-9.html', active: false },
];

function renderSidebar() {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  const currentId = container.dataset.active || 'home';
  const isSubPage = window.location.pathname.includes('/pages/');
  const prefix = isSubPage ? '../' : '';

  const navItems = MENU_LIST.map((item) => {
    const isCurrent = item.id === currentId;
    const href = item.active ? `${prefix}${item.file}` : '#';

    if (!item.active) {
      return `
        <span class="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-400 cursor-not-allowed select-none">
          <span>${item.label}</span>
          <span class="text-[10px] uppercase tracking-wide bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded">Soon</span>
        </span>`;
    }

    const activeClass = isCurrent
      ? 'bg-slate-900 text-white font-semibold'
      : 'text-slate-700 hover:bg-slate-100 font-medium';

    return `
      <a href="${href}" class="block px-3 py-2 rounded-lg text-sm transition ${activeClass}">
        ${item.label}
      </a>`;
  }).join('');

  container.innerHTML = `
    <!-- Header Mobile -->
    <div class="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
      <span class="font-bold text-sm tracking-tight text-slate-900">Dashboard Kalkulator</span>
      <button id="menuToggleBtn" class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50">
        Menu
      </button>
    </div>

    <!-- Overlay Mobile -->
    <div id="sidebarOverlay" class="fixed inset-0 bg-slate-900/40 z-40 hidden lg:hidden"></div>

    <!-- Sidebar -->
    <aside id="sidebarDrawer" class="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
      <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
        <div>
          <p class="text-sm font-bold tracking-tight text-slate-900">Dashboard Kerja</p>
          <p class="text-[11px] text-slate-500">9 Modul Kalkulator</p>
        </div>
        <button id="menuCloseBtn" class="lg:hidden text-slate-400 hover:text-slate-700 text-lg leading-none">&times;</button>
      </div>
      <nav class="flex-1 p-3 space-y-1 overflow-y-auto sidebar-scroll">
        ${navItems}
      </nav>
      <div class="p-4 border-t border-slate-100 text-[11px] text-slate-400">
        Versi 1.0 &middot; GitHub Pages
      </div>
    </aside>
  `;

  const drawer = document.getElementById('sidebarDrawer');
  const overlay = document.getElementById('sidebarOverlay');
  const toggleDrawer = (open) => {
    drawer.classList.toggle('-translate-x-full', !open);
    overlay.classList.toggle('hidden', !open);
  };

  document.getElementById('menuToggleBtn')?.addEventListener('click', () => toggleDrawer(true));
  document.getElementById('menuCloseBtn')?.addEventListener('click', () => toggleDrawer(false));
  overlay?.addEventListener('click', () => toggleDrawer(false));
}

renderSidebar();
