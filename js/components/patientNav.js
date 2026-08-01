/* Patient Navigation Component (Mobile Bottom Bar + Desktop Sidebar) */
import { store } from '../state.js';

export function renderPatientNav() {
  const activeTab = store.activeTab;

  const tabs = [
    { id: 'home', label: 'Home', icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
    { id: 'risk', label: 'AI Risk', icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
    { id: 'vitals', label: 'Vitals', icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>` },
    { id: 'nutrition', label: 'Nutrition', icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 6v6l4 2"/></svg>` },
    { id: 'documents', label: 'Documents', icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>` },
    { id: 'voice', label: 'Voice Note', icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>` },
    { id: 'triage', label: 'AI Chat', icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>` }
  ];

  return `
    <!-- Desktop Sidebar -->
    <aside class="desktop-sidebar">
      <div style="margin-bottom:1.5rem; padding-left:0.5rem;">
        <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">Patient Portal</span>
      </div>

      <nav style="display:flex; flex-direction:column; gap:0.5rem;">
        ${tabs.map(t => `
          <button class="nav-sidebar-btn ${activeTab === t.id ? 'active btn-primary' : ''}" data-tab="${t.id}">
            <span style="width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join('')}
      </nav>
    </aside>

    <!-- Mobile Bottom Tab Bar -->
    <nav class="bottom-nav">
      ${tabs.map(t => `
        <div class="nav-item ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">
          ${t.icon}
          <span>${t.label}</span>
        </div>
      `).join('')}
    </nav>
  `;
}

export function bindPatientNavEvents() {
  const sidebarBtns = document.querySelectorAll('.nav-sidebar-btn');
  const bottomItems = document.querySelectorAll('.bottom-nav .nav-item');

  const handleClick = (e) => {
    const tab = e.currentTarget.getAttribute('data-tab');
    if (tab) store.setActiveTab(tab);
  };

  sidebarBtns.forEach(btn => btn.addEventListener('click', handleClick));
  bottomItems.forEach(item => item.addEventListener('click', handleClick));
}
