/* Nurtura Landing Page Component - Exact Import from Stitch Design (Project ID: 9354865567882531907) */
import { store } from '../state.js';

export function renderLandingPage() {
  return `
    <div style="font-family:'Manrope', sans-serif; background-color:#fdf8f8; color:#1c1b1c; overflow-x:hidden;">
      
      <!-- Top Navigation Bar -->
      <nav style="position:sticky; top:0; width:100%; z-index:50; background-color:rgba(253, 248, 248, 0.85); backdrop-filter:blur(10px); border-bottom:1px solid #f8dcdd; box-shadow:0 2px 10px rgba(0,0,0,0.02);">
        <div style="display:flex; justify-content:space-between; align-items:center; max-width:1280px; margin:0 auto; padding:1rem 1.5rem;">
          
          <div style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;" id="nav-brand-click">
            <div style="width:36px; height:36px; border-radius:10px; background:linear-gradient(135deg, #90494e, #e89296); display:flex; align-items:center; justify-content:center; color:#FFF; font-weight:800; font-family:'Playfair Display', serif; font-size:1.2rem;">
              N
            </div>
            <div style="font-family:'Playfair Display', serif; font-size:1.5rem; font-weight:700; color:#90494e; tracking-tight:true;">
              NURTURA
            </div>
          </div>

          <div style="display:flex; gap:0.75rem; align-items:center;">
            <button id="btn-top-signin" class="btn" style="background:#90494e; color:#FFFFFF; border-radius:8px; padding:0.5rem 1.25rem; font-family:'Manrope', sans-serif; font-weight:600; font-size:0.875rem; border:none; cursor:pointer; box-shadow:0 4px 12px rgba(144, 73, 78, 0.2);">
              Sign In
            </button>
            <button id="btn-top-signup" class="btn" style="background:#f8dcdd; color:#90494e; border-radius:8px; padding:0.5rem 1.25rem; font-family:'Manrope', sans-serif; font-weight:600; font-size:0.875rem; border:none; cursor:pointer;">
              Sign Up
            </button>
          </div>

        </div>
      </nav>

      <!-- Hero Section -->
      <header style="position:relative; min-height:85vh; display:flex; align-items:center; overflow:hidden; padding-top:1rem;">
        
        <!-- Main Hero Image Component -->
        <div style="position:absolute; right:0; top:0; width:100%; height:100%; max-width:70%; z-index:0;">
          <img alt="Radiant expectant mother" style="width:100%; height:100%; object-fit:cover; object-position:right center; opacity:0.9;" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_ornXfmO7xsoeLaWzhIsjeAqsFZ1ueSbNrXfzABMnT-lcIKHfRVy4eJFEKULP1rJD7L0bYDdy9vGbzqKXSEs1_82ip9-tkQJYSzVgqUxSX-7uNKmcvmf_dUurFCggvVxoS_99PiS9BqmtiCYSEcGhhiGKHRJzfhfkG1SJx7Kq0O1uPZtph8Et7Kpj7dzJ-bxefw7_yFFV2x67K526vI_7dc1TeDyQLCBxRHIsCyUH2MkfqCgV5vyBT9iSLTmEAfh9JQ">
          <div style="position:absolute; inset:0; background:linear-gradient(90deg, #FDF8F8 45%, transparent 100%);"></div>
        </div>

        <div style="position:relative; z-index:10; max-width:1280px; margin:0 auto; padding:2rem 1.5rem; width:100%;">
          <div style="max-width:680px;">
            
            <div style="display:inline-block; padding:0.35rem 1rem; border-radius:9999px; background-color:#f8dcdd; color:#745f60; font-family:'Manrope', sans-serif; font-size:0.85rem; font-weight:600; margin-bottom:1.25rem;">
              🌸 Expert Maternity Care & AI Intelligence
            </div>

            <h1 style="font-family:'Playfair Display', serif; font-size:3.25rem; line-height:1.15; font-weight:700; color:#90494e; margin-bottom:1.5rem; letter-spacing:-0.02em;">
              NURTURA: Compassionate Care for Your Journey to Motherhood
            </h1>

            <p style="font-family:'Manrope', sans-serif; font-size:1.15rem; line-height:1.6; color:#534343; margin-bottom:2.25rem; max-width:580px;">
              Expert prenatal and postnatal support tailored to your unique story. We provide a sanctuary of health, guidance, and peace during your most transformative time.
            </p>

            <!-- Single Action Box: Sign In to Continue -->
            <div style="margin-bottom:2.5rem;">
              <button id="btn-hero-signin-continue" class="btn btn-lg" style="background-color:#90494e; color:#FFFFFF; border-radius:12px; padding:1rem 2.25rem; font-family:'Manrope', sans-serif; font-size:1.1rem; font-weight:700; border:none; cursor:pointer; box-shadow:0 6px 20px rgba(144, 73, 78, 0.3); display:inline-flex; align-items:center; gap:0.6rem; transition:transform 0.15s ease, box-shadow 0.15s ease;">
                <span>Sign In to Continue</span>
                <span style="font-size:1.25rem;">→</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      <!-- Our Services Section -->
      <section id="services" style="padding:5rem 1.5rem; background-color:rgba(255, 255, 255, 0.7);">
        <div style="max-width:1280px; margin:0 auto;">
          <div style="text-align:center; margin-bottom:3.5rem;">
            <h2 style="font-family:'Playfair Display', serif; font-size:2.5rem; font-weight:600; color:#90494e; margin-bottom:0.5rem;">Our Services</h2>
            <div style="height:4px; width:96px; background-color:#e89296; margin:0 auto; border-radius:9999px;"></div>
          </div>

          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:1.75rem;">
            
            <!-- Service Card 1 -->
            <div style="background:#FFFFFF; border:1px solid rgba(250, 222, 223, 0.8); border-radius:16px; padding:2.25rem 2rem; text-align:center; display:flex; flex-direction:column; align-items:center; box-shadow:0 4px 15px rgba(0,0,0,0.03); transition:transform 0.2s ease;">
              <div style="width:64px; height:64px; border-radius:50%; background-color:#f8dcdd; display:flex; align-items:center; justify-content:center; color:#90494e; font-size:2rem; margin-bottom:1.5rem;">
                🩸
              </div>
              <h3 style="font-family:'Playfair Display', serif; font-size:1.5rem; color:#90494e; margin-bottom:1rem;">Targeted Condition Screening</h3>
              <p style="font-family:'Manrope', sans-serif; font-size:0.95rem; color:#534343; line-height:1.6; margin-bottom:1.75rem;">
                Evaluates patient vitals, body composition trends, age, gestational age, and medical history to output quantified risk scores for major pregnancy complications (Preeclampsia, Gestational Diabetes Mellitus [GDM], and Anemia).
              </p>
              <button id="btn-service-risk" class="btn btn-sm" style="margin-top:auto; background:transparent; color:#90494e; font-family:'Manrope', sans-serif; font-weight:600; border:none; cursor:pointer; font-size:0.95rem;">
                Sign In to View Screening →
              </button>
            </div>

            <!-- Service Card 2 -->
            <div style="background:#FFFFFF; border:1px solid rgba(250, 222, 223, 0.8); border-radius:16px; padding:2.25rem 2rem; text-align:center; display:flex; flex-direction:column; align-items:center; box-shadow:0 4px 15px rgba(0,0,0,0.03); transition:transform 0.2s ease;">
              <div style="width:64px; height:64px; border-radius:50%; background-color:#f8dcdd; display:flex; align-items:center; justify-content:center; color:#90494e; font-size:2rem; margin-bottom:1.5rem;">
                📅
              </div>
              <h3 style="font-family:'Playfair Display', serif; font-size:1.5rem; color:#90494e; margin-bottom:1rem;">Trimester Guides & Nutrition</h3>
              <p style="font-family:'Manrope', sans-serif; font-size:0.95rem; color:#534343; line-height:1.6; margin-bottom:1.75rem;">
                Comprehensive roadmaps for every stage, detailing physical changes, tailored daily meal plans enriched with iron and folate, and developmental milestones for your baby.
              </p>
              <button id="btn-service-nutrition" class="btn btn-sm" style="margin-top:auto; background:transparent; color:#90494e; font-family:'Manrope', sans-serif; font-weight:600; border:none; cursor:pointer; font-size:0.95rem;">
                Sign In to View Guides →
              </button>
            </div>

            <!-- Service Card 3 -->
            <div style="background:#FFFFFF; border:1px solid rgba(250, 222, 223, 0.8); border-radius:16px; padding:2.25rem 2rem; text-align:center; display:flex; flex-direction:column; align-items:center; box-shadow:0 4px 15px rgba(0,0,0,0.03); transition:transform 0.2s ease;">
              <div style="width:64px; height:64px; border-radius:50%; background-color:#f8dcdd; display:flex; align-items:center; justify-content:center; color:#90494e; font-size:2rem; margin-bottom:1.5rem;">
                📄
              </div>
              <h3 style="font-family:'Playfair Display', serif; font-size:1.5rem; color:#90494e; margin-bottom:1rem;">Medical Document Intelligence</h3>
              <p style="font-family:'Manrope', sans-serif; font-size:0.95rem; color:#534343; line-height:1.6; margin-bottom:1.75rem;">
                Automated OCR report parsing that extracts exact diagnostic parameter values from uploaded lab report photos and flags out-of-range clinical markers.
              </p>
              <button id="btn-service-ocr" style="margin-top:auto; background:transparent; border:none; cursor:pointer; color:#90494e; font-family:'Manrope', sans-serif; font-weight:600; font-size:0.95rem;">
                Open OCR Analyzer →
              </button>
            </div>

          </div>
        </div>
      </section>

      <!-- Why Nurtura Section -->
      <section id="whynurtura" style="padding:5rem 1.5rem;">
        <div style="max-width:1280px; margin:0 auto;">
          <div style="display:flex; flex-direction:column; md-flex-direction:row; align-items:center; gap:3.5rem;">
            
            <!-- Image Placeholder -->
            <div style="flex:1; width:100%; position:relative;">
              <div style="border-radius:24px; overflow:hidden; box-shadow:0 20px 40px rgba(144, 73, 78, 0.15);">
                <img style="width:100%; height:auto; display:block;" alt="Soft warm healthcare providers" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9zenKL0Kq2X-zoEC-Mr37oiYePnlf2dt_fVuqL9h8hZ6-YdNCsyjf60EZcqoFDB9BXSMRVbdzWC2X0x7-jQ9Asdcr7G3TQpWZeFzpIFYud4fYL6uL5Oljwz0wbvEqiUiid8i5Yn8tnNlrMajLwzGWAs8cU8fWlatpVeb7KgIMNVsWzprEs3LC5djZjzKne4TqHG7cta9e7r4zrLHw_o6yIXw67sGERoAbIxPAjMZ1ClVzdC2kgyE3">
              </div>
            </div>

            <!-- Why Nurtura Text Content -->
            <div style="flex:1; width:100%;">
              <h2 style="font-family:'Playfair Display', serif; font-size:2.5rem; font-weight:600; color:#90494e; margin-bottom:1.75rem;">Why Nurtura?</h2>
              
              <div style="display:flex; flex-direction:column; gap:1.75rem;">
                
                <div style="display:flex; gap:1rem; align-items:flex-start;">
                  <div style="font-size:1.6rem; color:#90494e;">🛡️</div>
                  <div>
                    <h4 style="font-family:'Playfair Display', serif; font-size:1.35rem; color:#90494e; margin-bottom:0.25rem;">Unwavering Trust</h4>
                    <p style="font-family:'Manrope', sans-serif; font-size:0.95rem; color:#534343; line-height:1.6;">We prioritize medical excellence and transparency, ensuring you feel safe and informed at every turn.</p>
                  </div>
                </div>

                <div style="display:flex; gap:1rem; align-items:flex-start;">
                  <div style="font-size:1.6rem; color:#90494e;">🩺</div>
                  <div>
                    <h4 style="font-family:'Playfair Display', serif; font-size:1.35rem; color:#90494e; margin-bottom:0.25rem;">Clinical Expertise</h4>
                    <p style="font-family:'Manrope', sans-serif; font-size:0.95rem; color:#534343; line-height:1.6;">Our team consists of board-certified specialists with decades of experience in prenatal and postnatal health.</p>
                  </div>
                </div>

                <div style="display:flex; gap:1rem; align-items:flex-start;">
                  <div style="font-size:1.6rem; color:#90494e;">❤️</div>
                  <div>
                    <h4 style="font-family:'Playfair Display', serif; font-size:1.35rem; color:#90494e; margin-bottom:0.25rem;">Radical Empathy</h4>
                    <p style="font-family:'Manrope', sans-serif; font-size:0.95rem; color:#534343; line-height:1.6;">We don't just treat patients; we walk alongside mothers-to-be, honoring the emotional gravity of this experience.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- Stats / Milestone section -->
      <section style="padding:3.5rem 1.5rem; background-color:#f7f2f2;">
        <div style="max-width:1280px; margin:0 auto; display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:1.75rem; text-align:center;">
          
          <div style="padding:1.75rem 1.5rem; background:#FFFFFF; border-radius:16px; box-shadow:0 2px 8px rgba(0,0,0,0.04);">
            <div style="font-family:'Playfair Display', serif; font-size:2.75rem; font-weight:700; color:#90494e; margin-bottom:0.25rem;">15k+</div>
            <div style="font-family:'Manrope', sans-serif; font-size:0.75rem; font-weight:600; color:#534343; text-transform:uppercase; letter-spacing:0.1em;">Happy Mothers</div>
          </div>

          <div style="padding:1.75rem 1.5rem; background:#FFFFFF; border-radius:16px; box-shadow:0 2px 8px rgba(0,0,0,0.04);">
            <div style="font-family:'Playfair Display', serif; font-size:2.75rem; font-weight:700; color:#90494e; margin-bottom:0.25rem;">24/7</div>
            <div style="font-family:'Manrope', sans-serif; font-size:0.75rem; font-weight:600; color:#534343; text-transform:uppercase; letter-spacing:0.1em;">Expert Access</div>
          </div>

          <div style="padding:1.75rem 1.5rem; background:#FFFFFF; border-radius:16px; box-shadow:0 2px 8px rgba(0,0,0,0.04);">
            <div style="font-family:'Playfair Display', serif; font-size:2.75rem; font-weight:700; color:#90494e; margin-bottom:0.25rem;">50+</div>
            <div style="font-family:'Manrope', sans-serif; font-size:0.75rem; font-weight:600; color:#534343; text-transform:uppercase; letter-spacing:0.1em;">Specialists</div>
          </div>

          <div style="padding:1.75rem 1.5rem; background:#FFFFFF; border-radius:16px; box-shadow:0 2px 8px rgba(0,0,0,0.04);">
            <div style="font-family:'Playfair Display', serif; font-size:2.75rem; font-weight:700; color:#90494e; margin-bottom:0.25rem;">120+</div>
            <div style="font-family:'Manrope', sans-serif; font-size:0.75rem; font-weight:600; color:#534343; text-transform:uppercase; letter-spacing:0.1em;">Health Guides</div>
          </div>

        </div>
      </section>

      <!-- Footer -->
      <footer style="background-color:#f1eded; border-top:1px solid #f8dcdd; padding:2.5rem 1.5rem;">
        <div style="max-width:1280px; margin:0 auto; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <div>
            <div style="font-family:'Playfair Display', serif; font-size:1.5rem; font-weight:700; color:#90494e;">NURTURA</div>
            <p style="font-family:'Manrope', sans-serif; font-size:0.85rem; color:#534343; margin-top:0.25rem;">© 2026 NURTURA Maternity Care. Compassionate care for every stage.</p>
          </div>
          <div style="display:flex; gap:1.25rem; font-family:'Manrope', sans-serif; font-size:0.85rem; color:#534343;">
            <span>Privacy Policy</span> • <span>Terms of Service</span> • <span>Contact Us</span>
          </div>
        </div>
      </footer>

    </div>
  `;
}

export function bindLandingEvents() {
  const btnHeroContinue = document.getElementById("btn-hero-signin-continue");
  const btnServiceRisk = document.getElementById("btn-service-risk");
  const btnServiceNutrition = document.getElementById("btn-service-nutrition");
  const btnServiceOcr = document.getElementById("btn-service-ocr");

  const btnTopSignin = document.getElementById("btn-top-signin");
  const btnTopSignup = document.getElementById("btn-top-signup");

  function openAuthModal() {
    const overlay = document.getElementById("auth-modal-overlay");
    if (overlay) overlay.classList.add("active");
  }

  if (btnHeroContinue) btnHeroContinue.addEventListener("click", openAuthModal);
  if (btnTopSignin) btnTopSignin.addEventListener("click", openAuthModal);
  if (btnTopSignup) btnTopSignup.addEventListener("click", openAuthModal);

  if (btnServiceRisk) btnServiceRisk.addEventListener("click", openAuthModal);
  if (btnServiceNutrition) btnServiceNutrition.addEventListener("click", openAuthModal);
  if (btnServiceOcr) btnServiceOcr.addEventListener("click", () => window.location.href = '/public/index.html');
}
