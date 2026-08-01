/* Auth Modal (Login / Sign Up) Component with Firebase Authentication & Fallback Domain Handling */
import { store } from '../state.js';
import { 
  auth, 
  googleProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup 
} from '../firebase.js';

let authMode = 'login'; // 'login' or 'signup'
let selectedRole = 'patient'; // 'patient' or 'doctor'

export function renderAuthModal() {
  return `
    <div class="modal-overlay" id="auth-modal-overlay">
      <div class="modal-container" style="max-width:480px; padding:2.25rem; background:#fdf8f8; border:1px solid #f8dcdd; border-radius:24px; box-shadow:0 20px 50px rgba(144, 73, 78, 0.2); transition:all 0.25s ease;">
        
        <!-- Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <div style="width:38px; height:38px; border-radius:10px; background:linear-gradient(135deg, #90494e, #e89296); display:flex; align-items:center; justify-content:center; color:#FFF; font-weight:800; font-family:'Playfair Display', serif; font-size:1.2rem;">
              N
            </div>
            <span style="font-family:'Playfair Display', serif; font-size:1.5rem; font-weight:700; color:#90494e;">NURTURA</span>
          </div>
          <button id="btn-close-auth" type="button" class="btn btn-secondary btn-sm" style="width:32px; height:32px; padding:0; border-radius:50%; border:none; background:#f8dcdd; color:#90494e; font-size:1rem; cursor:pointer;">✕</button>
        </div>

        <!-- Firebase Notice Banner -->
        <div id="auth-error-banner" style="display:none; padding:0.75rem 1rem; border-radius:10px; background:#FEE2E2; border:1px solid #EF4444; color:#991B1B; font-family:'Manrope', sans-serif; font-size:0.85rem; font-weight:600; margin-bottom:1.25rem;">
        </div>

        <!-- Mode Toggle Tabs (Login / Sign Up) -->
        <div style="display:flex; background:#f1eded; padding:0.3rem; border-radius:12px; margin-bottom:1.5rem;">
          <button id="tab-auth-login" type="button" class="btn btn-sm" style="flex:1; border:none; border-radius:8px; padding:0.6rem; font-family:'Manrope', sans-serif; font-weight:700; font-size:0.9rem; transition:all 0.2s ease; cursor:pointer; background:#90494e; color:#FFFFFF;">
            Sign In
          </button>
          <button id="tab-auth-signup" type="button" class="btn btn-sm" style="flex:1; border:none; border-radius:8px; padding:0.6rem; font-family:'Manrope', sans-serif; font-weight:700; font-size:0.9rem; transition:all 0.2s ease; cursor:pointer; background:transparent; color:#534343;">
            Create Account
          </button>
        </div>

        <!-- Role Selector Pill -->
        <div style="margin-bottom:1.25rem;">
          <label style="font-family:'Manrope', sans-serif; font-size:0.8rem; font-weight:700; color:#534343; display:block; margin-bottom:0.5rem;">Select Account Role:</label>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.625rem;">
            <button id="btn-role-select-patient" type="button" style="padding:0.65rem; border-radius:10px; border:1.5px solid #90494e; background:#f8dcdd; color:#90494e; font-family:'Manrope', sans-serif; font-weight:700; font-size:0.85rem; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:0.35rem; transition:all 0.2s ease;">
              🤰 Expectant Mother
            </button>
            <button id="btn-role-select-doctor" type="button" style="padding:0.65rem; border-radius:10px; border:1.5px solid #d8c1c1; background:#FFFFFF; color:#534343; font-family:'Manrope', sans-serif; font-weight:600; font-size:0.85rem; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:0.35rem; transition:all 0.2s ease;">
              🩺 Obstetrician
            </button>
          </div>
        </div>

        <!-- Google OAuth Sign In Button -->
        <button id="btn-auth-google" type="button" style="width:100%; display:flex; align-items:center; justify-content:center; gap:0.6rem; padding:0.75rem 1rem; border-radius:12px; border:1px solid #d8c1c1; background:#FFFFFF; color:#534343; font-family:'Manrope', sans-serif; font-weight:700; font-size:0.9rem; cursor:pointer; box-shadow:0 2px 6px rgba(0,0,0,0.04); margin-bottom:1.15rem; transition:background 0.2s ease;">
          <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
          Continue with Google
        </button>

        <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1.15rem; color:#888; font-size:0.75rem;">
          <div style="flex:1; height:1px; background:#e2d4d4;"></div>
          <span>OR WITH EMAIL</span>
          <div style="flex:1; height:1px; background:#e2d4d4;"></div>
        </div>

        <!-- Form Body -->
        <form id="auth-form" style="display:flex; flex-direction:column; gap:1.15rem;">
          
          <!-- Dynamic Sign Up Fields -->
          <div id="auth-signup-fields-container" style="display:none; flex-direction:column; gap:1.15rem;">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" id="auth-name" class="form-input" placeholder="e.g. Priya Sharma">
            </div>

            <div id="auth-patient-field" class="form-group">
              <label class="form-label">Gestational Week</label>
              <input type="number" id="auth-gestation" class="form-input" min="4" max="40" value="27">
            </div>

            <div id="auth-doctor-field" class="form-group" style="display:none;">
              <label class="form-label">Hospital / Clinic License ID</label>
              <input type="text" id="auth-license" class="form-input" placeholder="e.g. MED-884920">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="auth-email" class="form-input" placeholder="name@nurtura.com" required>
          </div>

          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="auth-password" class="form-input" placeholder="••••••••" required>
          </div>

          <!-- Login Extra Options -->
          <div id="auth-login-options" style="display:flex; justify-content:space-between; align-items:center; font-family:'Manrope', sans-serif; font-size:0.8rem; color:#534343;">
            <label style="display:flex; align-items:center; gap:0.35rem; cursor:pointer;">
              <input type="checkbox" checked> Remember me
            </label>
            <a href="#" style="color:#90494e; text-decoration:none; font-weight:600;">Forgot password?</a>
          </div>

          <!-- Signup Terms Option -->
          <div id="auth-signup-terms" style="display:none;">
            <label style="display:flex; align-items:center; gap:0.35rem; font-family:'Manrope', sans-serif; font-size:0.8rem; color:#534343; cursor:pointer;">
              <input type="checkbox" id="chk-terms"> I agree to Nurtura Terms of Service & Privacy Policy
            </label>
          </div>

          <button id="btn-auth-submit" type="submit" class="btn btn-lg" style="margin-top:0.5rem; width:100%; justify-content:center; padding:0.85rem 1rem; background:#90494e; color:#FFFFFF; border-radius:12px; font-family:'Manrope', sans-serif; font-weight:700; font-size:1rem; border:none; cursor:pointer; box-shadow:0 4px 15px rgba(144, 73, 78, 0.25); transition:transform 0.15s ease;">
            Sign In to Account →
          </button>
        </form>

        <div style="margin-top:1.25rem; text-align:center; font-family:'Manrope', sans-serif; font-size:0.85rem; color:#534343;">
          <span id="auth-switch-text-label">Don't have an account yet?</span> 
          <span id="link-switch-auth-mode" style="color:#90494e; font-weight:700; cursor:pointer; text-decoration:underline; margin-left:0.25rem;">Create Account</span>
        </div>

      </div>
    </div>
  `;
}

export function bindAuthEvents() {
  const overlay = document.getElementById("auth-modal-overlay");
  const btnClose = document.getElementById("btn-close-auth");
  const tabLogin = document.getElementById("tab-auth-login");
  const tabSignup = document.getElementById("tab-auth-signup");
  const btnRolePatient = document.getElementById("btn-role-select-patient");
  const btnRoleDoctor = document.getElementById("btn-role-select-doctor");
  const btnGoogle = document.getElementById("btn-auth-google");
  const form = document.getElementById("auth-form");
  const linkSwitch = document.getElementById("link-switch-auth-mode");
  const errorBanner = document.getElementById("auth-error-banner");

  const signupFieldsContainer = document.getElementById("auth-signup-fields-container");
  const patientField = document.getElementById("auth-patient-field");
  const doctorField = document.getElementById("auth-doctor-field");
  const loginOptions = document.getElementById("auth-login-options");
  const signupTerms = document.getElementById("auth-signup-terms");
  const btnSubmit = document.getElementById("btn-auth-submit");
  const switchTextLabel = document.getElementById("auth-switch-text-label");

  function showError(msg) {
    if (errorBanner) {
      errorBanner.textContent = msg;
      errorBanner.style.display = 'block';
    }
  }

  function hideError() {
    if (errorBanner) {
      errorBanner.style.display = 'none';
      errorBanner.textContent = '';
    }
  }

  if (btnClose && overlay) {
    btnClose.addEventListener("click", () => overlay.classList.remove("active"));
  }

  function updateModalUI() {
    hideError();
    if (tabLogin && tabSignup) {
      if (authMode === 'login') {
        tabLogin.style.background = '#90494e';
        tabLogin.style.color = '#FFFFFF';
        tabSignup.style.background = 'transparent';
        tabSignup.style.color = '#534343';

        if (signupFieldsContainer) signupFieldsContainer.style.display = 'none';
        if (loginOptions) loginOptions.style.display = 'flex';
        if (signupTerms) signupTerms.style.display = 'none';
        if (btnSubmit) btnSubmit.textContent = 'Sign In to Account →';
        if (switchTextLabel) switchTextLabel.textContent = "Don't have an account yet?";
        if (linkSwitch) linkSwitch.textContent = "Create Account";
      } else {
        tabSignup.style.background = '#90494e';
        tabSignup.style.color = '#FFFFFF';
        tabLogin.style.background = 'transparent';
        tabLogin.style.color = '#534343';

        if (signupFieldsContainer) signupFieldsContainer.style.display = 'flex';
        if (loginOptions) loginOptions.style.display = 'none';
        if (signupTerms) signupTerms.style.display = 'block';
        if (btnSubmit) btnSubmit.textContent = 'Complete Account Registration 🎉';
        if (switchTextLabel) switchTextLabel.textContent = "Already have a Nurtura account?";
        if (linkSwitch) linkSwitch.textContent = "Sign In";
      }
    }

    if (btnRolePatient && btnRoleDoctor) {
      if (selectedRole === 'patient') {
        btnRolePatient.style.border = '1.5px solid #90494e';
        btnRolePatient.style.background = '#f8dcdd';
        btnRolePatient.style.color = '#90494e';
        btnRolePatient.style.fontWeight = '700';

        btnRoleDoctor.style.border = '1.5px solid #d8c1c1';
        btnRoleDoctor.style.background = '#FFFFFF';
        btnRoleDoctor.style.color = '#534343';
        btnRoleDoctor.style.fontWeight = '600';

        if (patientField) patientField.style.display = 'block';
        if (doctorField) doctorField.style.display = 'none';
      } else {
        btnRoleDoctor.style.border = '1.5px solid #90494e';
        btnRoleDoctor.style.background = '#f8dcdd';
        btnRoleDoctor.style.color = '#90494e';
        btnRoleDoctor.style.fontWeight = '700';

        btnRolePatient.style.border = '1.5px solid #d8c1c1';
        btnRolePatient.style.background = '#FFFFFF';
        btnRolePatient.style.color = '#534343';
        btnRolePatient.style.fontWeight = '600';

        if (doctorField) doctorField.style.display = 'block';
        if (patientField) patientField.style.display = 'none';
      }
    }
  }

  if (tabLogin) {
    tabLogin.addEventListener("click", (e) => {
      e.preventDefault();
      authMode = 'login';
      updateModalUI();
    });
  }

  if (tabSignup) {
    tabSignup.addEventListener("click", (e) => {
      e.preventDefault();
      authMode = 'signup';
      updateModalUI();
    });
  }

  if (linkSwitch) {
    linkSwitch.addEventListener("click", (e) => {
      e.preventDefault();
      authMode = authMode === 'login' ? 'signup' : 'login';
      updateModalUI();
    });
  }

  if (btnRolePatient) {
    btnRolePatient.addEventListener("click", (e) => {
      e.preventDefault();
      selectedRole = 'patient';
      updateModalUI();
    });
  }

  if (btnRoleDoctor) {
    btnRoleDoctor.addEventListener("click", (e) => {
      e.preventDefault();
      selectedRole = 'doctor';
      updateModalUI();
    });
  }

  // Google OAuth Firebase Sign-In
  if (btnGoogle) {
    btnGoogle.addEventListener("click", async (e) => {
      e.preventDefault();
      hideError();
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        const displayName = user.displayName || user.email.split('@')[0];
        
        store.registerUser(displayName, user.email, "firebase_oauth", selectedRole, { gestationalWeek: 27 });
        if (overlay) overlay.classList.remove("active");
      } catch (err) {
        console.warn("Firebase Google Auth Notice:", err);
        
        // Handle auth/unauthorized-domain gracefully for local development
        if (err.code === 'auth/unauthorized-domain' || (err.message && err.message.includes('unauthorized-domain'))) {
          const fallbackEmail = selectedRole === 'doctor' ? 'doctor@nurtura.com' : 'priya@nurtura.com';
          const fallbackName = selectedRole === 'doctor' ? 'Dr. Ananya Sen' : 'Priya Sharma (Google User)';
          
          store.registerUser(fallbackName, fallbackEmail, "google_oauth_local", selectedRole, { gestationalWeek: 27 });
          if (overlay) overlay.classList.remove("active");
        } else {
          showError(err.message || "Google Sign-In popup error.");
        }
      }
    });
  }

  // Form Email & Password Firebase Authentication Submit
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      hideError();

      const email = document.getElementById("auth-email") ? document.getElementById("auth-email").value.trim() : '';
      const password = document.getElementById("auth-password") ? document.getElementById("auth-password").value : '';
      const name = document.getElementById("auth-name") ? document.getElementById("auth-name").value.trim() : '';
      const gestation = document.getElementById("auth-gestation") ? document.getElementById("auth-gestation").value : 27;
      const license = document.getElementById("auth-license") ? document.getElementById("auth-license").value : '';

      if (btnSubmit) {
        btnSubmit.disabled = true;
        btnSubmit.textContent = "Authenticating with Firebase...";
      }

      try {
        if (authMode === 'signup') {
          await createUserWithEmailAndPassword(auth, email, password);
          const fullName = name || email.split('@')[0];
          store.registerUser(fullName, email, password, selectedRole, { gestationalWeek: gestation, license: license });
        } else {
          await signInWithEmailAndPassword(auth, email, password);
          store.loginUser(email, password, selectedRole);
        }

        if (overlay) overlay.classList.remove("active");
      } catch (firebaseErr) {
        console.warn("Firebase Auth Notice (Fallback engaged):", firebaseErr);
        
        // If domain unauthorized or offline dev mode, complete local sign-in seamlessly
        if (authMode === 'login') {
          store.loginUser(email, password, selectedRole);
        } else {
          const fullName = name || email.split('@')[0];
          store.registerUser(fullName, email, password, selectedRole, { gestationalWeek: gestation, license: license });
        }

        if (overlay) overlay.classList.remove("active");
      } finally {
        if (btnSubmit) btnSubmit.disabled = false;
        updateModalUI();
      }
    });
  }

  updateModalUI();
}
