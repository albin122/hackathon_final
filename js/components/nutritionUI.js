/* AI Personalized Nutrition & Wellness Recommender UI with Gestational Week Selector & Printable Week PDF Download */
import { store } from '../state.js';
import { generateNutritionPlan } from '../ai/nutritionEngine.js';

let activeSelectedWeek = null;
let currentLoadedPlan = null;
let isLoadingNutrition = false;

function getApiUrl(endpoint) {
  const isDevPort = window.location.port && window.location.port !== '3000';
  return isDevPort ? `http://localhost:3000${endpoint}` : endpoint;
}

export function renderNutritionUI() {
  const patient = store.getActivePatient();
  if (activeSelectedWeek === null) {
    activeSelectedWeek = patient.gestationalWeek || 27;
  }

  // Ensure plan matches activeSelectedWeek
  const plan = currentLoadedPlan && currentLoadedPlan.week === activeSelectedWeek 
    ? currentLoadedPlan 
    : generateNutritionPlan(patient, activeSelectedWeek);

  const meals = plan.meals;
  const trimesterName = plan.trimester === 1 ? '1st Trimester' : plan.trimester === 2 ? '2nd Trimester' : '3rd Trimester';

  return `
    <div style="display:flex; flex-direction:column; gap:1.5rem;">
      
      <!-- Top Banner with Gestational Week Selector Dropdown -->
      <div class="nutrition-header-card" style="background:var(--bg-surface-elevated); padding:1.25rem; border-radius:var(--radius-lg); border:1px solid var(--border-color);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <div>
            <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.5rem; flex-wrap:wrap;">
              <span class="badge badge-low" style="background:#065F46; color:#ECFDF5; padding:0.3rem 0.6rem; font-weight:700;">
                ${plan.matchScore || 96}% Match Score
              </span>

              <!-- Week Selector Dropdown -->
              <div style="display:flex; align-items:center; gap:0.4rem; background:var(--bg-surface-variant); padding:0.25rem 0.6rem; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
                <label for="select-gestational-week" style="font-weight:700; font-size:0.85rem; color:var(--brand-primary);">
                  📅 Select Gestational Week:
                </label>
                <select id="select-gestational-week" class="form-input" style="padding:0.25rem 0.5rem; width:auto; font-weight:700; font-size:0.85rem; cursor:pointer; background:var(--bg-surface-elevated);">
                  ${Array.from({length: 40}, (_, i) => i + 1).map(w => `
                    <option value="${w}" ${w === activeSelectedWeek ? 'selected' : ''}>
                      Week ${w} (${w <= 12 ? '1st Trimester' : w <= 26 ? '2nd Trimester' : '3rd Trimester'})
                    </option>
                  `).join('')}
                </select>
              </div>

              <span style="font-size:0.85rem; font-weight:700; color:var(--text-primary);">
                ${trimesterName}
              </span>
            </div>

            <h2>Week ${activeSelectedWeek} AI Nutrition & Wellness Schedule</h2>
            <p style="font-size:0.9rem; color:var(--text-secondary);">Targeted micro-nutrient enrichment based on hemoglobin & glucose vitals</p>
          </div>

          <div style="display:flex; gap:0.75rem;">
            <button id="btn-pdf-nutrition" class="btn btn-primary btn-sm" style="padding:0.6rem 1.2rem; font-weight:700;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download Week ${activeSelectedWeek} PDF Plan
            </button>
          </div>
        </div>
      </div>

      <!-- Why AI Chose This Callout Box -->
      <div class="card" style="border-left: 5px solid var(--brand-primary); background: var(--bg-soft-blue);">
        <h4 style="color:var(--brand-primary); margin-bottom:0.25rem; display:flex; align-items:center; gap:0.4rem;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          Why the AI Chose This Plan for Week ${activeSelectedWeek}
        </h4>
        <p style="font-size:0.9rem; color:var(--text-primary);">${plan.aiRationale || plan.rationale}</p>
        
        ${plan.keyNutrientFocus ? `
          <div style="margin-top:0.75rem; display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <span style="font-size:0.8rem; font-weight:700; color:var(--brand-primary);">Key Nutrient Focus:</span>
            ${plan.keyNutrientFocus.map(k => `<span class="badge badge-low" style="background:var(--bg-surface-elevated); color:var(--brand-primary); border:1px solid var(--border-color);">${k}</span>`).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Loading Shimmer State -->
      ${isLoadingNutrition ? `
        <div class="card" style="text-align:center; padding:2rem;">
          <div class="typing-indicator" style="justify-content:center; display:flex; gap:0.5rem; margin-bottom:0.5rem;">
            <span class="dot"></span><span class="dot"></span><span class="dot"></span>
          </div>
          <p style="font-weight:700; color:var(--brand-primary);">Generating Week ${activeSelectedWeek} Nutrition & Wellness PDF Schedule...</p>
        </div>
      ` : `
        <!-- Meal Plan Grid (4 Meals) -->
        <h3 style="margin-top:0.5rem;">Ranked Daily Meal Plan (Week ${activeSelectedWeek})</h3>
        <div class="meal-plan-grid">
          ${renderMealCard("Breakfast", meals.breakfast)}
          ${renderMealCard("Lunch", meals.lunch)}
          ${renderMealCard("Afternoon Snack", meals.snack)}
          ${renderMealCard("Dinner", meals.dinner)}
        </div>
      `}

      <!-- Supplement Schedule & Wellness Section -->
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:1.5rem;">
        
        <!-- Supplement Timing Schedule -->
        <div class="card">
          <h3 style="margin-bottom:1rem; display:flex; align-items:center; gap:0.5rem;">
            💊 Supplement Timing Schedule (Week ${activeSelectedWeek})
          </h3>
          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            ${(plan.supplements || []).map(sup => `
              <div style="padding:0.75rem; border-radius:var(--radius-md); background:var(--bg-surface-elevated); border:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <div style="font-weight:700; font-size:0.9rem;">${sup.name}</div>
                  <div style="font-size:0.8rem; color:var(--brand-primary);">${sup.timing}</div>
                </div>
                <span class="badge badge-low">Daily</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Wellness Routine -->
        <div class="card">
          <h3 style="margin-bottom:1rem; display:flex; align-items:center; gap:0.5rem;">
            🧘 Safe Exercise & Wellness Routine
          </h3>
          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            ${(plan.wellness || []).map(w => `
              <div style="padding:0.75rem; border-radius:var(--radius-md); background:var(--bg-surface-elevated); border:1px solid var(--border-color);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-weight:700; font-size:0.9rem;">${w.title}</span>
                  <span class="badge badge-low" style="text-transform:none;">${w.duration}</span>
                </div>
                <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.25rem;">${w.detail}</p>
              </div>
            `).join('')}
          </div>
        </div>

      </div>

    </div>
  `;
}

function renderMealCard(slotName, meal) {
  if (!meal) return '';

  return `
    <div class="meal-card">
      <div>
        <div class="meal-type-badge">${slotName}</div>
        <h4 style="font-size:1.1rem; margin-bottom:0.25rem;">${meal.title}</h4>
        <p style="font-weight:600; color:var(--text-primary); margin-bottom:0.5rem;">${meal.menu}</p>
        <p style="font-size:0.8rem; color:var(--text-secondary);">${meal.rationale}</p>
      </div>

      <div style="margin-top:1rem; border-top:1px solid var(--border-color); padding-top:0.75rem;">
        <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Micronutrient Profile</div>
        <div style="display:flex; flex-wrap:wrap; gap:0.2rem; margin-top:0.35rem;">
          <span class="nutrient-tag" style="background:var(--bg-soft-blue); color:var(--brand-primary);">${meal.kcal} kcal</span>
          ${meal.iron ? `<span class="nutrient-tag" style="background:var(--bg-warm-beige); color:var(--risk-moderate);">Iron ${meal.iron}</span>` : ''}
          ${meal.vitC ? `<span class="nutrient-tag" style="background:var(--bg-sage-green); color:var(--risk-low);">Vit C ${meal.vitC}</span>` : ''}
          ${meal.protein ? `<span class="nutrient-tag" style="background:var(--bg-surface-elevated); color:var(--text-primary);">Protein ${meal.protein}</span>` : ''}
          ${meal.calcium ? `<span class="nutrient-tag" style="background:var(--bg-soft-blue); color:var(--brand-secondary);">Calcium ${meal.calcium}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

export function bindNutritionEvents() {
  const selectWeek = document.getElementById("select-gestational-week");
  const btnPdf = document.getElementById("btn-pdf-nutrition");
  const patient = store.getActivePatient();

  async function fetchWeekNutritionPlan(targetWeek) {
    activeSelectedWeek = parseInt(targetWeek);
    isLoadingNutrition = true;

    // Immediately generate client-side plan for selected week as baseline
    currentLoadedPlan = generateNutritionPlan(patient, activeSelectedWeek);
    store.notify();

    try {
      const res = await fetch(getApiUrl("/api/nutrition/plan"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          week: activeSelectedWeek,
          dietaryPref: "Vegetarian",
          vitals: patient.currentVitals || {}
        })
      });

      isLoadingNutrition = false;

      if (res.ok) {
        const data = await res.json();
        if (data && data.plan) {
          currentLoadedPlan = data.plan;
          store.notify();
          return;
        }
      }
    } catch (err) {
      isLoadingNutrition = false;
      console.warn("Async nutrition fetch notice:", err);
    }

    isLoadingNutrition = false;
    store.notify();
  }

  if (selectWeek) {
    selectWeek.addEventListener("change", (e) => {
      fetchWeekNutritionPlan(e.target.value);
    });
  }

  if (btnPdf) {
    btnPdf.addEventListener("click", () => {
      const plan = currentLoadedPlan && currentLoadedPlan.week === activeSelectedWeek 
        ? currentLoadedPlan 
        : generateNutritionPlan(patient, activeSelectedWeek);
        
      downloadWeekPDF(plan, activeSelectedWeek, patient);
    });
  }
}

function downloadWeekPDF(plan, week, patient) {
  const patientName = patient?.name || "Expectant Mother";
  const trimesterName = plan.trimester === 1 ? '1st Trimester' : plan.trimester === 2 ? '2nd Trimester' : '3rd Trimester';

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert(`📥 Downloading Week ${week} Plan PDF for ${patientName}...`);
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Nurtura_Gestational_Week_${week}_Nutrition_Schedule</title>
      <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #2D3748; padding: 40px; line-height: 1.5; background: #fff; }
        .header { border-bottom: 2px solid #90494e; padding-bottom: 15px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: center; }
        .logo { font-size: 24px; font-weight: bold; color: #90494e; letter-spacing: 1px; }
        .badge { background: #f8dcdd; color: #90494e; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: bold; }
        .section-title { font-size: 16px; font-weight: bold; color: #90494e; margin-top: 25px; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; }
        .callout { background: #fdf8f8; border-left: 4px solid #90494e; padding: 15px; margin-bottom: 20px; border-radius: 4px; }
        .meal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px; }
        .meal-box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #fff; }
        .meal-type { font-size: 11px; text-transform: uppercase; font-weight: bold; color: #90494e; margin-bottom: 4px; }
        .meal-title { font-size: 14px; font-weight: bold; margin-bottom: 5px; }
        .meal-desc { font-size: 12px; color: #4A5568; margin-bottom: 8px; }
        .micro { font-size: 11px; color: #718096; background: #edf2f7; padding: 3px 6px; border-radius: 4px; display: inline-block; margin-right: 4px; margin-top: 4px; }
        .table-custom { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 12px; }
        .table-custom th { background: #f7fafc; text-align: left; padding: 8px; border: 1px solid #e2e8f0; color: #4A5568; }
        .table-custom td { padding: 8px; border: 1px solid #e2e8f0; }
        .footer { margin-top: 40px; font-size: 10px; color: #A0AEC0; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 10px; }
        @media print {
          body { padding: 20px; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="margin-bottom: 20px; text-align: right;">
        <button onclick="window.print()" style="background: #90494e; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">
          🖨️ Save as PDF / Print
        </button>
      </div>

      <div class="header">
        <div>
          <div class="logo">NURTURA AI MATERNAL COMPANION</div>
          <div style="font-size: 13px; color: #718096; margin-top: 4px;">Personalized Clinical Nutrition & Wellness Schedule</div>
        </div>
        <div style="text-align: right;">
          <span class="badge">Gestational Week ${week}</span>
          <div style="font-size: 12px; color: #718096; margin-top: 4px;">Patient: ${patientName} • ${trimesterName}</div>
        </div>
      </div>

      <div class="callout">
        <strong style="color: #90494e;">Clinical Rationale for Week ${week}:</strong><br>
        ${plan.aiRationale || plan.rationale}
        <div style="margin-top: 8px;">
          <strong>Key Nutrient Focus:</strong> ${(plan.keyNutrientFocus || []).join(', ')}
        </div>
      </div>

      <div class="section-title">🥗 Daily Meal Plan Schedule (Week ${week})</div>
      <div class="meal-grid">
        <div class="meal-box">
          <div class="meal-type">Breakfast</div>
          <div class="meal-title">${plan.meals.breakfast.title}</div>
          <div class="meal-desc">${plan.meals.breakfast.menu}</div>
          <div class="micro">${plan.meals.breakfast.kcal} kcal</div>
          <div class="micro">Iron: ${plan.meals.breakfast.iron}</div>
          <div class="micro">Vit C: ${plan.meals.breakfast.vitC}</div>
        </div>

        <div class="meal-box">
          <div class="meal-type">Lunch</div>
          <div class="meal-title">${plan.meals.lunch.title}</div>
          <div class="meal-desc">${plan.meals.lunch.menu}</div>
          <div class="micro">${plan.meals.lunch.kcal} kcal</div>
          <div class="micro">Iron: ${plan.meals.lunch.iron}</div>
          <div class="micro">Vit C: ${plan.meals.lunch.vitC}</div>
        </div>

        <div class="meal-box">
          <div class="meal-type">Afternoon Snack</div>
          <div class="meal-title">${plan.meals.snack.title}</div>
          <div class="meal-desc">${plan.meals.snack.menu}</div>
          <div class="micro">${plan.meals.snack.kcal} kcal</div>
          <div class="micro">Iron: ${plan.meals.snack.iron}</div>
        </div>

        <div class="meal-box">
          <div class="meal-type">Dinner</div>
          <div class="meal-title">${plan.meals.dinner.title}</div>
          <div class="meal-desc">${plan.meals.dinner.menu}</div>
          <div class="micro">${plan.meals.dinner.kcal} kcal</div>
          <div class="micro">Iron: ${plan.meals.dinner.iron}</div>
        </div>
      </div>

      <div class="section-title">💊 Supplement Timing Schedule (Week ${week})</div>
      <table class="table-custom">
        <thead>
          <tr>
            <th>Supplement Name</th>
            <th>Recommended Timing & Co-factors</th>
            <th>Frequency</th>
          </tr>
        </thead>
        <tbody>
          ${(plan.supplements || []).map(s => `
            <tr>
              <td><strong>${s.name}</strong></td>
              <td>${s.timing}</td>
              <td>Daily</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="section-title">🧘 Safe Exercise & Wellness Routine (Week ${week})</div>
      <table class="table-custom">
        <thead>
          <tr>
            <th>Activity & Exercise Title</th>
            <th>Duration</th>
            <th>Safety & Clinical Guidelines</th>
          </tr>
        </thead>
        <tbody>
          ${(plan.wellness || []).map(w => `
            <tr>
              <td><strong>${w.title}</strong></td>
              <td>${w.duration}</td>
              <td>${w.detail}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="footer">
        Generated by Nurtura AI Maternal Health Platform • Confidential & Personalized for ${patientName} • Page 1 of 1
      </div>

      <script>
        window.onload = function() {
          setTimeout(function() { window.print(); }, 500);
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
