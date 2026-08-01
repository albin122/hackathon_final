/* Onboarding Wizard Modal Component */
import { store } from '../state.js';

let currentStep = 1;

export function renderOnboardingModal() {
  return `
    <div class="modal-overlay" id="onboarding-modal-overlay">
      <div class="modal-container" style="padding:2rem;">
        
        <!-- Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
          <div>
            <span style="font-size:0.75rem; font-weight:700; color:var(--brand-primary); text-transform:uppercase;">Step ${currentStep} of 4</span>
            <h3>Welcome to Nurtura AI</h3>
          </div>
          <button id="btn-close-onboarding" class="btn btn-secondary btn-sm" style="width:32px; height:32px; padding:0; border-radius:50%;">✕</button>
        </div>

        <!-- Step Progress Bar -->
        <div style="height:6px; background:var(--bg-surface-elevated); border-radius:3px; overflow:hidden; margin-bottom:1.5rem;">
          <div style="height:100%; width:${(currentStep / 4) * 100}%; background:linear-gradient(90deg, var(--brand-primary), var(--brand-secondary)); transition:width 0.3s ease;"></div>
        </div>

        <!-- Step 1: Personal Profile -->
        ${currentStep === 1 ? `
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <h4>Step 1: Maternal Profile</h4>
            <div class="form-group">
              <label class="form-label">Full Name:</label>
              <input type="text" id="onboard-name" class="form-input" value="Priya S.">
            </div>
            <div class="form-group">
              <label class="form-label">Maternal Age:</label>
              <input type="number" id="onboard-age" class="form-input" value="29">
            </div>
          </div>
        ` : ''}

        <!-- Step 2: Gestational Details -->
        ${currentStep === 2 ? `
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <h4>Step 2: Pregnancy Gestation</h4>
            <div class="form-group">
              <label class="form-label">Current Gestational Week:</label>
              <input type="number" id="onboard-week" class="form-input" min="4" max="40" value="27">
            </div>
            <div class="form-group">
              <label class="form-label">Estimated Due Date:</label>
              <input type="date" id="onboard-duedate" class="form-input" value="2026-10-30">
            </div>
          </div>
        ` : ''}

        <!-- Step 3: Medical History -->
        ${currentStep === 3 ? `
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <h4>Step 3: Medical & Nutritional History</h4>
            <p style="font-size:0.85rem; color:var(--text-muted);">Select any pre-existing conditions:</p>
            <label style="display:flex; align-items:center; gap:0.5rem;"><input type="checkbox" checked> Mild Hypertension</label>
            <label style="display:flex; align-items:center; gap:0.5rem;"><input type="checkbox" checked> Prior Anemia</label>
            <label style="display:flex; align-items:center; gap:0.5rem;"><input type="checkbox"> Family Diabetes History</label>
            <label style="display:flex; align-items:center; gap:0.5rem;"><input type="checkbox" checked> Strict Vegetarian Diet</label>
          </div>
        ` : ''}

        <!-- Step 4: AI Initial Scan Completed -->
        ${currentStep === 4 ? `
          <div style="text-align:center; padding:1rem 0;">
            <div style="font-size:3.5rem; margin-bottom:0.5rem;">🎉</div>
            <h3>First AI Risk Assessment Ready!</h3>
            <p style="margin-top:0.5rem; color:var(--text-secondary);">Nurtura has analyzed your vitals baseline and compiled your custom nutrition schedule.</p>
            
            <div style="margin-top:1.5rem; padding:1rem; background:var(--bg-soft-blue); border-radius:var(--radius-md); border:1px solid var(--border-color); text-align:left;">
              <div style="font-weight:700; color:var(--brand-primary);">Initial Scan Summary:</div>
              <ul style="font-size:0.85rem; margin-left:1.25rem; margin-top:0.35rem; color:var(--text-primary);">
                <li>Gestational Week 27 • Moderate Preeclampsia Watch</li>
                <li>High Anemia Protection Active (Iron & Vitamin C prioritized)</li>
                <li>Dr. Sharma assigned as Obstetrician</li>
              </ul>
            </div>
          </div>
        ` : ''}

        <!-- Buttons Footer -->
        <div style="display:flex; justify-content:space-between; margin-top:2rem;">
          ${currentStep > 1 ? `
            <button id="btn-onboard-prev" class="btn btn-secondary btn-sm">Back</button>
          ` : `<div></div>`}

          ${currentStep < 4 ? `
            <button id="btn-onboard-next" class="btn btn-primary btn-sm">Next Step →</button>
          ` : `
            <button id="btn-onboard-finish" class="btn btn-primary btn-sm">Launch App Dashboard 🎉</button>
          `}
        </div>

      </div>
    </div>
  `;
}

export function bindOnboardingEvents() {
  const overlay = document.getElementById("onboarding-modal-overlay");
  const btnClose = document.getElementById("btn-close-onboarding");
  const btnPrev = document.getElementById("btn-onboard-prev");
  const btnNext = document.getElementById("btn-onboard-next");
  const btnFinish = document.getElementById("btn-onboard-finish");

  if (btnClose && overlay) btnClose.addEventListener("click", () => overlay.classList.remove("active"));

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      currentStep--;
      store.notify();
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      currentStep++;
      store.notify();
    });
  }

  if (btnFinish && overlay) {
    btnFinish.addEventListener("click", () => {
      overlay.classList.remove("active");
      store.setActiveTab("risk");
    });
  }
}
