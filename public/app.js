/* Nurtura Main SPA Application Entry Point */
import { store } from './state.js';
import { auth, onAuthStateChanged } from './firebase.js';
import { renderLandingPage, bindLandingEvents } from './components/landing.js';
import { renderHeader, bindHeaderEvents } from './components/header.js';
import { renderPatientNav, bindPatientNavEvents } from './components/patientNav.js';
import { renderRiskEngineUI, bindRiskEngineEvents } from './components/riskEngineUI.js';
import { renderVitalsUI, bindVitalsEvents } from './components/vitalsUI.js';
import { renderNutritionUI, bindNutritionEvents } from './components/nutritionUI.js';
import { renderDocumentUI, bindDocumentEvents } from './components/documentUI.js';
import { renderVoiceUI, bindVoiceEvents } from './components/voiceUI.js';
import { renderTriageUI, bindTriageEvents } from './components/triageUI.js';
import { renderDoctorDashboard, bindDoctorEvents } from './components/doctorDashboard.js';
import { renderOnboardingModal, bindOnboardingEvents } from './components/onboardingModal.js';
import { renderSOSModal, bindSOSEvents } from './components/sosModal.js';
import { renderAuthModal, bindAuthEvents } from './components/authModal.js';
import { renderChatWidget } from './components/chatWidget.js';

function renderApp() {
  const root = document.getElementById("app-root");
  if (!root) return;

  const role = store.activeRole || 'patient';
  const activeTab = store.activeTab || 'home';
  const activePatient = store.getActivePatient();

  let contentHtml = '';

  try {
    if (role === 'landing') {
      contentHtml = `
        ${renderLandingPage()}
      `;
    } else if (role === 'doctor') {
      contentHtml = `
        ${renderHeader()}
        <main class="main-content">
          ${renderDoctorDashboard()}
        </main>
      `;
    } else {
      // Patient View
      let tabHtml = '';
      if (activeTab === 'home') {
        tabHtml = renderPatientHomeOverview(activePatient);
      } else if (activeTab === 'risk') {
        tabHtml = renderRiskEngineUI();
      } else if (activeTab === 'vitals') {
        tabHtml = renderVitalsUI();
      } else if (activeTab === 'nutrition') {
        tabHtml = renderNutritionUI();
      } else if (activeTab === 'documents') {
        tabHtml = renderDocumentUI();
      } else if (activeTab === 'voice') {
        tabHtml = renderVoiceUI();
      } else if (activeTab === 'triage') {
        tabHtml = renderTriageUI();
      } else {
        tabHtml = renderPatientHomeOverview(activePatient);
      }

      contentHtml = `
        ${renderHeader()}
        <div class="app-container">
          ${renderPatientNav()}
          <main class="main-content">
            ${tabHtml}
          </main>
        </div>

        <!-- Floating SOS Button accessible on every patient screen -->
        <button class="sos-floating-btn" id="btn-floating-sos" title="Emergency SOS">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </button>
      `;
    }

    root.innerHTML = `
      ${contentHtml}
      ${renderOnboardingModal()}
      ${renderSOSModal()}
      ${renderAuthModal()}
    `;

    // Bind Events according to active view
    bindHeaderEvents();
    bindAuthEvents();

    if (role === 'landing') {
      bindLandingEvents();
    } else if (role === 'doctor') {
      bindDoctorEvents();
    } else {
      bindPatientNavEvents();
      if (activeTab === 'risk') bindRiskEngineEvents();
      if (activeTab === 'vitals') bindVitalsEvents();
      if (activeTab === 'nutrition') bindNutritionEvents();
      if (activeTab === 'documents') bindDocumentEvents();
      if (activeTab === 'voice') bindVoiceEvents();
      if (activeTab === 'triage') bindTriageEvents();
      if (activeTab === 'home' || !activeTab) bindPatientHomeEvents();

      const floatingSos = document.getElementById("btn-floating-sos");
      if (floatingSos) {
        floatingSos.addEventListener("click", () => {
          const overlay = document.getElementById("sos-modal-overlay");
          if (overlay) overlay.classList.add("active");
        });
      }
    }

    bindOnboardingEvents();
    bindSOSEvents();

  } catch (err) {
    console.error("renderApp error:", err);
    root.innerHTML = `
      ${renderHeader()}
      <div class="app-container">
        ${renderPatientNav()}
        <main class="main-content">
          ${renderPatientHomeOverview(activePatient)}
        </main>
      </div>
    `;
    bindHeaderEvents();
    bindPatientNavEvents();
    bindPatientHomeEvents();
  }
}

function renderPatientHomeOverview(patient) {
  if (!patient) return '<div>No patient loaded.</div>';

  return `
    <div class="patient-home-grid">
      <!-- Welcome Hero Banner -->
      <div class="card welcome-hero-card">
        <div class="welcome-badge">Gestational Week ${patient.gestationalWeek} • Trimester ${patient.trimester}</div>
        <h2>Welcome back, ${patient.name} 👋</h2>
        <p class="welcome-subtext">Your next prenatal checkup with Dr. Ananya Sen is scheduled for <strong>August 12, 2026</strong>. Here is your daily maternal health summary.</p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="btn-home-log-vitals">📊 Log Today's Vitals</button>
          <button class="btn btn-secondary" id="btn-home-triage">💬 AI Symptom Check</button>
        </div>
      </div>

      <!-- Quick Action Cards -->
      <div class="quick-actions-row">
        <div class="card action-card border-blue" id="card-action-risk">
          <div class="card-icon">🛡️</div>
          <h3>Risk Predictor</h3>
          <p>Explainable risk attribution for Preeclampsia, GDM & Anemia.</p>
        </div>

        <div class="card action-card border-green" id="card-action-nutrition">
          <div class="card-icon">🥗</div>
          <h3>Nutrition Plan</h3>
          <p>Daily meal planner enriched with iron & folate targets.</p>
        </div>

        <div class="card action-card border-amber" id="card-action-ocr">
          <div class="card-icon">📄</div>
          <h3>Document OCR</h3>
          <p>Parse blood test reports & ultrasounds with AI.</p>
        </div>

        <div class="card action-card border-rose" id="card-action-forecast">
          <div class="card-icon">📈</div>
          <h3>Vitals Forecast</h3>
          <p>Predictive BP & glucose trajectory monitoring.</p>
        </div>
      </div>
    </div>
  `;
}

function bindPatientHomeEvents() {
  const btnLogVitals = document.getElementById("btn-home-log-vitals");
  const btnTriage = document.getElementById("btn-home-triage");
  const cardRisk = document.getElementById("card-action-risk");
  const cardNutrition = document.getElementById("card-action-nutrition");
  const cardOcr = document.getElementById("card-action-ocr");
  const cardForecast = document.getElementById("card-action-forecast");

  if (btnLogVitals) btnLogVitals.addEventListener("click", () => store.setActiveTab("vitals"));
  if (btnTriage) btnTriage.addEventListener("click", () => store.setActiveTab("triage"));
  if (cardRisk) cardRisk.addEventListener("click", () => store.setActiveTab("risk"));
  if (cardNutrition) cardNutrition.addEventListener("click", () => store.setActiveTab("nutrition"));
  if (cardOcr) cardOcr.addEventListener("click", () => store.setActiveTab("documents"));
  if (cardForecast) cardForecast.addEventListener("click", () => store.setActiveTab("vitals"));
}

// Initial App Launch - Immediate & Resilient Execution
store.subscribe(renderApp);

if (auth && typeof onAuthStateChanged === 'function') {
  try {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("Firebase Auth Authenticated:", user.email);
        const email = user.email;
        const displayName = user.displayName || email.split('@')[0];
        const existingUser = store.registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (existingUser) {
          store.currentUser = existingUser;
        } else {
          store.registerUser(displayName, email, "firebase_oauth", "patient");
        }
      }
    });
  } catch (err) {
    console.warn("Auth state sync notice:", err);
  }
}

// Render app immediately
renderApp();
try { renderChatWidget(); } catch(e) { console.log(e); }
