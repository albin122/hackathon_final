/* Doctor Dashboard Component */
import { store } from '../state.js';
import { renderPatientDetailView, bindPatientDetailEvents } from './patientDetailUI.js';

let filterLevel = 'ALL'; // 'ALL', 'High', 'Moderate', 'Low'

export function renderDoctorDashboard() {
  const patients = store.patients;
  const activePatient = store.getActivePatient();

  const filteredPatients = patients.filter(p => {
    if (filterLevel === 'ALL') return true;
    const highestRisk = getHighestRiskLevel(p);
    return highestRisk === filterLevel;
  });

  return `
    <div class="doctor-layout">
      
      <!-- Top Doctor Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
        <div>
          <h2>Obstetrician Clinical Oversight Dashboard</h2>
          <p>Dr. Sharma's Active Patient Roster • High-Risk Triage Priority</p>
        </div>

        <div style="display:flex; gap:0.5rem; align-items:center;">
          <span style="font-size:0.85rem; font-weight:700; color:var(--text-muted);">Filter Risk:</span>
          <button class="btn btn-sm ${filterLevel === 'ALL' ? 'btn-primary' : 'btn-secondary'} btn-doc-filter" data-level="ALL">All Patients (${patients.length})</button>
          <button class="btn btn-sm ${filterLevel === 'High' ? 'btn-danger' : 'btn-secondary'} btn-doc-filter" data-level="High">High Risk</button>
          <button class="btn btn-sm ${filterLevel === 'Moderate' ? 'btn-primary' : 'btn-secondary'} btn-doc-filter" data-level="Moderate">Moderate</button>
          <button class="btn btn-sm ${filterLevel === 'Low' ? 'btn-secondary' : 'btn-secondary'} btn-doc-filter" data-level="Low">Low Risk</button>
        </div>
      </div>

      <!-- Split Screen View -->
      <div class="doctor-split-view">
        
        <!-- Left: Patient Roster List -->
        <div class="patient-list-card">
          <h4 style="margin-bottom:0.5rem; display:flex; justify-content:space-between;">
            <span>Patient Roster</span>
            <span style="font-size:0.8rem; color:var(--brand-primary); font-weight:600;">Sorted by Risk Score</span>
          </h4>

          <div style="display:flex; flex-direction:column; gap:0.75rem; max-height:75vh; overflow-y:auto;">
            ${filteredPatients.map(p => {
              const highestRisk = getHighestRiskLevel(p);
              const isSelected = p.id === activePatient.id;

              return `
                <div class="patient-item-row ${isSelected ? 'active' : ''}" data-patientid="${p.id}">
                  <div class="patient-meta-header">
                    <span style="font-weight:700; font-size:1.05rem;">${p.name}</span>
                    <span class="badge badge-${highestRisk.toLowerCase()}">${highestRisk}</span>
                  </div>

                  <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--text-muted);">
                    <span>Week ${p.gestationalWeek} • Age ${p.age}</span>
                    <span>BP: ${p.currentVitals.bpSystolic}/${p.currentVitals.bpDiastolic}</span>
                  </div>

                  ${p.clinicalOverride && p.clinicalOverride.isOverridden ? `
                    <div style="font-size:0.75rem; color:var(--risk-moderate); font-weight:700; display:flex; align-items:center; gap:0.25rem;">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                      AI Assessment Overridden
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Right: Patient Detailed Clinical Inspection View -->
        <div class="patient-detail-panel" id="doctor-patient-detail-container">
          ${renderPatientDetailView(activePatient)}
        </div>

      </div>

    </div>
  `;
}

function getHighestRiskLevel(patient) {
  const scores = patient.riskScores || {};
  const levels = [
    scores.preeclampsia?.level || 'Low',
    scores.gestationalDiabetes?.level || 'Low',
    scores.anemia?.level || 'Low'
  ];

  if (levels.includes('High')) return 'High';
  if (levels.includes('Moderate')) return 'Moderate';
  return 'Low';
}

export function bindDoctorEvents() {
  const filters = document.querySelectorAll(".btn-doc-filter");
  const rows = document.querySelectorAll(".patient-item-row");

  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filterLevel = btn.getAttribute("data-level");
      store.notify();
    });
  });

  rows.forEach(row => {
    row.addEventListener("click", () => {
      const pid = row.getAttribute("data-patientid");
      store.setActivePatient(pid);
    });
  });

  bindPatientDetailEvents();
}
