/* Doctor Patient Detailed Inspector Component */
import { store } from '../state.js';

export function renderPatientDetailView(patient) {
  if (!patient) return `<div>Select a patient from the roster on the left.</div>`;

  const scores = patient.riskScores || {};
  const vitals = patient.currentVitals || {};
  const override = patient.clinicalOverride || {};

  return `
    <div style="display:flex; flex-direction:column; gap:1.5rem;">
      
      <!-- Patient Header Information -->
      <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--border-color); padding-bottom:1rem;">
        <div>
          <div style="display:flex; align-items:center; gap:0.75rem;">
            <h2 style="font-size:1.6rem;">${patient.name}</h2>
            <span class="gestation-badge">Week ${patient.gestationalWeek}</span>
            <span style="font-size:0.85rem; color:var(--text-muted);">Due: ${patient.dueDate}</span>
          </div>
          <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">
            Age: ${patient.age} yrs • History: ${patient.medicalHistory.length ? patient.medicalHistory.join(', ') : 'None Reported'}
          </p>
        </div>

        <div style="display:flex; gap:0.5rem;">
          <button class="btn btn-primary btn-sm" id="btn-doc-msg-patient">
            💬 Message Patient
          </button>
        </div>
      </div>

      <!-- AI Risk Scores & Explainability Grid -->
      <div>
        <h4 style="margin-bottom:0.75rem;">AI Risk Breakdown & Clinical Factors</h4>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1rem;">
          
          <div class="card" style="border-top: 4px solid var(--risk-high);">
            <div style="display:flex; justify-content:space-between;">
              <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted);">PREECLAMPSIA</span>
              <span class="badge badge-${(scores.preeclampsia?.level || 'Low').toLowerCase()}">${scores.preeclampsia?.level || 'Low'}</span>
            </div>
            <div style="font-size:1.8rem; font-weight:800; margin:0.3rem 0; color:var(--brand-primary);">${scores.preeclampsia?.score || 15}%</div>
            <div style="font-size:0.75rem; color:var(--text-secondary);">
              Top factor: ${scores.preeclampsia?.topFactors[0]?.factor || 'BP Stable'} (+${scores.preeclampsia?.topFactors[0]?.impact || 0}%)
            </div>
          </div>

          <div class="card" style="border-top: 4px solid var(--risk-moderate);">
            <div style="display:flex; justify-content:space-between;">
              <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted);">GESTATIONAL DIABETES</span>
              <span class="badge badge-${(scores.gestationalDiabetes?.level || 'Low').toLowerCase()}">${scores.gestationalDiabetes?.level || 'Low'}</span>
            </div>
            <div style="font-size:1.8rem; font-weight:800; margin:0.3rem 0; color:var(--brand-primary);">${scores.gestationalDiabetes?.score || 15}%</div>
            <div style="font-size:0.75rem; color:var(--text-secondary);">
              Top factor: ${scores.gestationalDiabetes?.topFactors[0]?.factor || 'Glucose Normal'}
            </div>
          </div>

          <div class="card" style="border-top: 4px solid var(--risk-low);">
            <div style="display:flex; justify-content:space-between;">
              <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted);">ANEMIA RISK</span>
              <span class="badge badge-${(scores.anemia?.level || 'Low').toLowerCase()}">${scores.anemia?.level || 'Low'}</span>
            </div>
            <div style="font-size:1.8rem; font-weight:800; margin:0.3rem 0; color:var(--brand-primary);">${scores.anemia?.score || 15}%</div>
            <div style="font-size:0.75rem; color:var(--text-secondary);">
              Top factor: ${scores.anemia?.topFactors[0]?.factor || 'Hb Normal'}
            </div>
          </div>

        </div>
      </div>

      <!-- Current Vitals Summary Table -->
      <div class="card">
        <h4 style="margin-bottom:0.75rem;">Latest Vitals & Extracted Reports</h4>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:1rem;">
          <div style="padding:0.75rem; background:var(--bg-surface-elevated); border-radius:var(--radius-md);">
            <span style="font-size:0.75rem; color:var(--text-muted);">Blood Pressure</span>
            <div style="font-size:1.2rem; font-weight:800; color:${vitals.bpSystolic >= 140 ? 'var(--risk-high)' : 'var(--text-primary)'};">
              ${vitals.bpSystolic}/${vitals.bpDiastolic} mmHg
            </div>
          </div>

          <div style="padding:0.75rem; background:var(--bg-surface-elevated); border-radius:var(--radius-md);">
            <span style="font-size:0.75rem; color:var(--text-muted);">Fasting Glucose</span>
            <div style="font-size:1.2rem; font-weight:800; color:${vitals.fastingGlucose > 105 ? 'var(--risk-moderate)' : 'var(--text-primary)'};">
              ${vitals.fastingGlucose} mg/dL
            </div>
          </div>

          <div style="padding:0.75rem; background:var(--bg-surface-elevated); border-radius:var(--radius-md);">
            <span style="font-size:0.75rem; color:var(--text-muted);">Hemoglobin</span>
            <div style="font-size:1.2rem; font-weight:800; color:${vitals.hemoglobin < 10.5 ? 'var(--risk-high)' : 'var(--text-primary)'};">
              ${vitals.hemoglobin} g/dL
            </div>
          </div>

          <div style="padding:0.75rem; background:var(--bg-surface-elevated); border-radius:var(--radius-md);">
            <span style="font-size:0.75rem; color:var(--text-muted);">Weight Velocity</span>
            <div style="font-size:1.2rem; font-weight:800;">
              ${vitals.weight} kg (${vitals.weightVelocity || 0.4} kg/wk)
            </div>
          </div>
        </div>
      </div>

      <!-- Clinical Notes & AI Override Controls -->
      <div class="clinical-notes-section">
        <h4 style="margin-bottom:0.75rem; display:flex; justify-content:space-between; align-items:center;">
          <span>Clinical Notes & AI Assessment Management</span>
          <span style="font-size:0.75rem; color:var(--text-muted);">Audit Trail Encrypted</span>
        </h4>

        <div class="form-group">
          <label class="form-label">Doctor Observations & Instructions:</label>
          <textarea id="doc-notes-input" class="form-textarea" rows="3" placeholder="Enter clinical notes e.g. 'Prescribed low-dose aspirin and daily home BP log...'">${override.notes || ''}</textarea>
        </div>

        <div class="ai-override-box">
          <label style="display:flex; align-items:center; gap:0.5rem; font-weight:700; cursor:pointer;">
            <input type="checkbox" id="chk-override-ai" ${override.isOverridden ? 'checked' : ''}>
            <span>Override AI Risk Level Assessment</span>
          </label>

          <div id="override-select-container" style="display:${override.isOverridden ? 'block' : 'none'}; margin-top:0.75rem;">
            <label class="form-label">Select Doctor Revised Risk Level:</label>
            <select id="select-override-level" class="form-select">
              <option value="Low" ${override.overriddenLevel === 'Low' ? 'selected' : ''}>Low Risk</option>
              <option value="Moderate" ${override.overriddenLevel === 'Moderate' ? 'selected' : ''}>Moderate Risk</option>
              <option value="High" ${override.overriddenLevel === 'High' ? 'selected' : ''}>High Risk</option>
            </select>
          </div>
        </div>

        <div style="margin-top:1rem; text-align:right;">
          <button class="btn btn-primary btn-sm" id="btn-save-clinical-notes">
            Save Clinical Assessment
          </button>
        </div>
      </div>

    </div>
  `;
}

export function bindPatientDetailEvents() {
  const patient = store.getActivePatient();
  const chkOverride = document.getElementById("chk-override-ai");
  const containerSelect = document.getElementById("override-select-container");
  const btnSaveNotes = document.getElementById("btn-save-clinical-notes");
  const btnMsg = document.getElementById("btn-doc-msg-patient");

  if (chkOverride && containerSelect) {
    chkOverride.addEventListener("change", (e) => {
      containerSelect.style.display = e.target.checked ? "block" : "none";
    });
  }

  if (btnSaveNotes) {
    btnSaveNotes.addEventListener("click", () => {
      const notes = document.getElementById("doc-notes-input").value;
      const isOverridden = chkOverride ? chkOverride.checked : false;
      const level = isOverridden ? document.getElementById("select-override-level").value : null;

      store.overrideClinicalAssessment(patient.id, level, notes);
      alert("✅ Clinical notes and AI assessment override saved successfully!");
    });
  }

  if (btnMsg) {
    btnMsg.addEventListener("click", () => {
      const text = prompt(`Send direct doctor message to ${patient.name}:`);
      if (text) {
        store.addChatMessage(patient.id, {
          sender: "ai",
          text: `🩺 Dr. Sharma: "${text}"`,
          timestamp: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})
        });
        alert(`Message sent to ${patient.name}.`);
      }
    });
  }
}
