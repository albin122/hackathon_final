/* Emergency SOS Modal Component */

export function renderSOSModal() {
  return `
    <div class="modal-overlay" id="sos-modal-overlay">
      <div class="modal-container" style="border:3px solid #EF4444; max-width:520px; padding:2rem; background:var(--bg-surface);">
        
        <div style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:1rem;">
          <div style="width:72px; height:72px; border-radius:50%; background:#FEE2E2; border:3px solid #EF4444; color:#DC2626; display:flex; align-items:center; justify-content:center; font-size:2.2rem; animation: pulse-red 1.5s infinite;">
            🚨
          </div>

          <h2 style="color:#DC2626; font-size:1.75rem;">EMERGENCY SOS ACTIVATED</h2>
          <p style="font-size:0.95rem; color:var(--text-primary); font-weight:600;">
            Immediate Maternity Assistance Dispatched
          </p>

          <div style="width:100%; padding:1rem; border-radius:var(--radius-md); background:var(--bg-surface-elevated); border:1px solid var(--border-color); text-align:left; font-size:0.85rem;">
            <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem;">
              <span style="color:var(--text-muted);">Encrypted Location:</span>
              <span style="font-weight:700; color:var(--brand-primary);">Lat 28.6139°, Lon 77.2090° (Live GPS)</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem;">
              <span style="color:var(--text-muted);">Care Team Alerted:</span>
              <span style="font-weight:700; color:var(--risk-low);">Dr. Sharma & St. Mary Obstetric ER</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-muted);">Patient Medical Summary:</span>
              <span style="font-weight:700;">Priya S. • W27 • BP Spike / Preeclampsia Alert</span>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.75rem; width:100%; margin-top:0.5rem;">
            <a href="tel:911" class="btn btn-danger btn-lg" style="width:100%; text-decoration:none;">
              📞 Call Local Emergency Services (911)
            </a>
            <button id="btn-cancel-sos" class="btn btn-secondary btn-sm" style="width:100%;">
              Cancel SOS Alert
            </button>
          </div>

        </div>

      </div>
    </div>
  `;
}

export function bindSOSEvents() {
  const overlay = document.getElementById("sos-modal-overlay");
  const btnCancel = document.getElementById("btn-cancel-sos");

  if (btnCancel && overlay) {
    btnCancel.addEventListener("click", () => {
      overlay.classList.remove("active");
    });
  }
}
