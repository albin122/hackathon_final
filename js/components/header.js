/* Header Component with Role Switcher & Sign Out */
import { store } from '../state.js';

export function renderHeader() {
  const activeRole = store.activeRole;
  const theme = store.theme;
  const unreadCount = (store.notifications || []).filter(n => !n.read).length;
  const currentUser = store.currentUser || { name: 'Priya Sharma', role: 'patient' };

  return `
    <header style="background:var(--bg-surface); border-bottom:1px solid var(--border-color); position:sticky; top:0; z-index:900; box-shadow:0 2px 10px rgba(144, 73, 78, 0.05);">
      <div style="max-width:1240px; margin:0 auto; padding:0.75rem 1.25rem; display:flex; justify-content:space-between; align-items:center;">
        
        <!-- App Logo & Title -->
        <div style="display:flex; align-items:center; gap:0.75rem; cursor:pointer;" id="header-logo-click">
          <div style="width:38px; height:38px; border-radius:12px; background:linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light)); display:flex; align-items:center; justify-content:center; color:#FFF; font-weight:800; font-family:'Playfair Display', serif; font-size:1.2rem;">
            N
          </div>
          <div>
            <span style="font-family:'Playfair Display', serif; font-weight:700; font-size:1.3rem; color:var(--brand-primary); letter-spacing:-0.02em;">Nurtura</span>
            <span style="font-size:0.7rem; background:var(--brand-secondary); color:var(--brand-primary); font-weight:700; padding:0.15rem 0.5rem; border-radius:9999px; margin-left:0.35rem;">AI PLATFORM</span>
          </div>
        </div>

        <!-- Right Controls: Logged In Account Badge, Role Switcher (Mother / Doctor), Sign Out -->
        <div style="display:flex; align-items:center; gap:0.85rem;">
          
          ${activeRole !== 'landing' ? `
            <div style="display:flex; align-items:center; gap:0.5rem; background:var(--brand-secondary); padding:0.35rem 0.85rem; border-radius:9999px; border:1px solid rgba(144, 73, 78, 0.15);">
              <span style="font-size:0.9rem;">${activeRole === 'doctor' ? '🩺' : '🤰'}</span>
              <span style="font-family:'Manrope', sans-serif; font-size:0.85rem; font-weight:700; color:var(--brand-primary);">${activeRole === 'doctor' ? 'Dr. Ananya Sen' : currentUser.name || 'Priya Sharma'}</span>
            </div>

            <div style="display:flex; background:var(--bg-surface-variant); padding:0.2rem; border-radius:var(--radius-md); border:1px solid var(--border-color);">
              <button id="btn-role-patient" class="btn btn-sm ${activeRole === 'patient' ? 'btn-primary' : ''}" style="border:none; padding:0.35rem 0.85rem; font-size:0.8rem;">
                Mother
              </button>
              <button id="btn-role-doctor" class="btn btn-sm ${activeRole === 'doctor' ? 'btn-primary' : ''}" style="border:none; padding:0.35rem 0.85rem; font-size:0.8rem;">
                Doctor
              </button>
            </div>

            <button id="btn-header-signout" class="btn btn-secondary btn-sm" style="font-size:0.8rem; border-radius:8px;">
              Sign Out
            </button>
          ` : `
            <button id="btn-header-auth-trigger" class="btn btn-primary btn-sm" style="border-radius:8px;">
              Sign In
            </button>
          `}

        </div>
      </div>
    </header>
  `;
}

export function bindHeaderEvents() {
  const logo = document.getElementById("header-logo-click");
  const btnRolePatient = document.getElementById("btn-role-patient");
  const btnRoleDoctor = document.getElementById("btn-role-doctor");
  const btnHeaderAuth = document.getElementById("btn-header-auth-trigger");
  const btnSignout = document.getElementById("btn-header-signout");

  if (logo) logo.addEventListener("click", () => store.setRole("landing"));
  if (btnRolePatient) btnRolePatient.addEventListener("click", () => store.setRole("patient"));
  if (btnRoleDoctor) btnRoleDoctor.addEventListener("click", () => store.setRole("doctor"));

  if (btnHeaderAuth) {
    btnHeaderAuth.addEventListener("click", () => {
      const overlay = document.getElementById("auth-modal-overlay");
      if (overlay) overlay.classList.add("active");
    });
  }

  if (btnSignout) {
    btnSignout.addEventListener("click", () => {
      store.setRole("landing");
    });
  }
}
