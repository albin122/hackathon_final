/* Nurtura State Management & Store */

const INITIAL_PATIENTS = [
  {
    id: "p1",
    name: "Priya Sharma",
    email: "priya@nurtura.com",
    password: "password123",
    age: 29,
    gestationalWeek: 27,
    trimester: 3,
    dueDate: "2026-10-30",
    medicalHistory: ["Mild Hypertension", "Prior Anemia"],
    currentVitals: {
      bpSystolic: 148,
      bpDiastolic: 96,
      fastingGlucose: 112,
      postprandialGlucose: 135,
      hemoglobin: 9.8,
      weight: 64.5,
      weightVelocity: 0.45, // kg/week
      heartRate: 84,
      loggedAt: "2026-07-31T08:40:00"
    },
    vitalsHistory: [
      { date: "Jul 10", systolic: 128, diastolic: 82, glucose: 104, hb: 10.4, weight: 63.1 },
      { date: "Jul 17", systolic: 134, diastolic: 86, glucose: 108, hb: 10.1, weight: 63.6 },
      { date: "Jul 24", systolic: 140, diastolic: 90, glucose: 110, hb: 10.0, weight: 64.0 },
      { date: "Jul 31", systolic: 148, diastolic: 96, glucose: 112, hb: 9.8, weight: 64.5 }
    ],
    riskScores: {
      preeclampsia: {
        score: 68,
        level: "Moderate",
        confidence: 0.89,
        topFactors: [
          { factor: "Rising BP trend", impact: 42 },
          { factor: "Low hemoglobin", impact: 28 },
          { factor: "Weight gain velocity", impact: 18 },
          { factor: "Maternal age & history", impact: 12 }
        ]
      },
      gestationalDiabetes: {
        score: 38,
        level: "Low",
        confidence: 0.92,
        topFactors: [
          { factor: "Fasting glucose elevated", impact: 55 },
          { factor: "BMI history", impact: 45 }
        ]
      },
      anemia: {
        score: 78,
        level: "High",
        confidence: 0.94,
        topFactors: [
          { factor: "Hemoglobin < 10.0 g/dL", impact: 65 },
          { factor: "Fatigue symptom flag", impact: 35 }
        ]
      }
    },
    clinicalOverride: {
      isOverridden: false,
      overriddenLevel: null,
      notes: "Patient shows elevated BP on Jul 31. Prescribed daily monitoring. Recheck in 3 days.",
      updatedAt: "2026-07-31T10:00:00"
    },
    documents: [
      {
        id: "doc1",
        title: "Complete Blood Count (CBC) Report",
        date: "2026-07-28",
        type: "Lab Report",
        extracted: {
          hemoglobin: { value: 9.8, unit: "g/dL", status: "Low", flag: "Anemia risk" },
          platelets: { value: 210, unit: "x10^3/uL", status: "Normal", flag: "Stable" },
          wbc: { value: 8.5, unit: "x10^3/uL", status: "Normal", flag: "Stable" }
        },
        confidence: 96,
        status: "Reviewed by Dr. Sharma"
      }
    ],
    chatHistory: [
      {
        sender: "ai",
        text: "Hello Priya! I'm Nurtura AI. How are you feeling today?",
        timestamp: "08:30 AM"
      }
    ]
  }
];

class Store {
  constructor() {
    this.activeRole = 'landing'; // 'landing', 'patient', 'doctor'
    this.activeTab = 'home'; // 'home', 'risk', 'vitals', 'nutrition', 'documents', 'triage'
    this.activePatientId = 'p1';
    
    // Load Registered Users from LocalStorage
    const savedUsers = localStorage.getItem('nurtura_registered_users');
    this.registeredUsers = savedUsers ? JSON.parse(savedUsers) : [
      { name: "Priya Sharma", email: "priya@nurtura.com", password: "password123", role: "patient", gestationalWeek: 27 },
      { name: "Dr. Ananya Sen", email: "doctor@nurtura.com", password: "password123", role: "doctor", license: "MED-994820" }
    ];

    const savedPatient = localStorage.getItem('nurtura_current_user');
    this.currentUser = savedPatient ? JSON.parse(savedPatient) : this.registeredUsers[0];

    const savedPatients = localStorage.getItem('nurtura_patients');
    this.patients = savedPatients ? JSON.parse(savedPatients) : INITIAL_PATIENTS;

    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    localStorage.setItem('nurtura_patients', JSON.stringify(this.patients));
    localStorage.setItem('nurtura_registered_users', JSON.stringify(this.registeredUsers));
    if (this.currentUser) {
      localStorage.setItem('nurtura_current_user', JSON.stringify(this.currentUser));
    }
    this.listeners.forEach(l => l(this));
  }

  setRole(role) {
    this.activeRole = role;
    this.notify();
  }

  setActiveTab(tab) {
    this.activeTab = tab;
    this.notify();
  }

  setActivePatient(patientId) {
    this.activePatientId = patientId;
    this.notify();
  }

  getActivePatient() {
    let patient = this.patients.find(p => p.id === this.activePatientId);
    if (!patient && this.patients.length > 0) {
      patient = this.patients[0];
    }
    if (patient && this.currentUser && this.currentUser.role === 'patient') {
      patient.name = this.currentUser.name || patient.name;
    }
    return patient;
  }

  // Exact Account Authentication Methods
  registerUser(name, email, password, role, extra = {}) {
    const existing = this.registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      existing.name = name;
      existing.password = password;
      existing.role = role;
      if (extra.gestationalWeek) existing.gestationalWeek = parseInt(extra.gestationalWeek);
      this.currentUser = existing;
    } else {
      const newUser = {
        id: "usr_" + Date.now(),
        name: name,
        email: email,
        password: password,
        role: role,
        gestationalWeek: extra.gestationalWeek ? parseInt(extra.gestationalWeek) : 27,
        license: extra.license || ''
      };
      this.registeredUsers.push(newUser);
      this.currentUser = newUser;

      if (role === 'patient') {
        const newPatientObj = {
          id: "p_" + Date.now(),
          name: name,
          email: email,
          age: 28,
          gestationalWeek: extra.gestationalWeek ? parseInt(extra.gestationalWeek) : 27,
          trimester: extra.gestationalWeek > 26 ? 3 : extra.gestationalWeek > 12 ? 2 : 1,
          dueDate: "2026-11-15",
          medicalHistory: ["Routine Monitoring"],
          currentVitals: {
            bpSystolic: 120,
            bpDiastolic: 80,
            fastingGlucose: 95,
            postprandialGlucose: 120,
            hemoglobin: 11.5,
            weight: 62.0,
            weightVelocity: 0.35,
            heartRate: 78,
            loggedAt: new Date().toISOString()
          },
          vitalsHistory: [
            { date: "Today", systolic: 120, diastolic: 80, glucose: 95, hb: 11.5, weight: 62.0 }
          ],
          riskScores: {
            preeclampsia: { score: 15, level: "Low", confidence: 0.95, topFactors: [{ factor: "Normal BP", impact: 100 }] },
            gestationalDiabetes: { score: 20, level: "Low", confidence: 0.95, topFactors: [{ factor: "Normal Fasting Sugar", impact: 100 }] },
            anemia: { score: 15, level: "Low", confidence: 0.95, topFactors: [{ factor: "Normal Hemoglobin", impact: 100 }] }
          },
          documents: [],
          chatHistory: [
            { sender: "ai", text: `Hello ${name}! Welcome to Nurtura. How are you feeling today?`, timestamp: "Just now" }
          ]
        };
        this.patients.unshift(newPatientObj);
        this.activePatientId = newPatientObj.id;
      }
    }

    this.activeRole = role;
    this.notify();
    return true;
  }

  loginUser(email, password, role = 'patient') {
    const user = this.registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      this.currentUser = user;
      const matchingPatient = this.patients.find(p => p.email && p.email.toLowerCase() === email.toLowerCase());
      if (matchingPatient) {
        this.activePatientId = matchingPatient.id;
      }
      this.activeRole = user.role || role;
      this.notify();
      return { success: true, user: user };
    }

    // Default fallback registration if user signs in with new credentials
    const fallbackName = email.split('@')[0].replace('.', ' ');
    const formattedName = fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1);
    this.registerUser(formattedName, email, password, role);
    return { success: true, user: this.currentUser };
  }

  logVitals(newVitals) {
    const patient = this.getActivePatient();
    if (!patient) return;

    patient.currentVitals = {
      ...patient.currentVitals,
      ...newVitals,
      loggedAt: new Date().toISOString()
    };

    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    patient.vitalsHistory.push({
      date: dateStr,
      systolic: newVitals.bpSystolic || patient.currentVitals.bpSystolic,
      diastolic: newVitals.bpDiastolic || patient.currentVitals.bpDiastolic,
      glucose: newVitals.fastingGlucose || patient.currentVitals.fastingGlucose,
      hb: newVitals.hemoglobin || patient.currentVitals.hemoglobin,
      weight: newVitals.weight || patient.currentVitals.weight
    });

    this.notify();
  }

  addDocument(patientId, docObj) {
    const patient = this.patients.find(p => p.id === patientId) || this.getActivePatient();
    if (patient) {
      if (!patient.documents) patient.documents = [];
      const existingIdx = patient.documents.findIndex(d => d.id === docObj.id);
      if (existingIdx >= 0) {
        patient.documents[existingIdx] = docObj;
      } else {
        patient.documents.unshift(docObj);
      }
      this.notify();
    }
  }

  updatePatientVitals(patientId, vitalsObj) {
    const patient = this.patients.find(p => p.id === patientId) || this.getActivePatient();
    if (patient && vitalsObj) {
      patient.currentVitals = {
        ...patient.currentVitals,
        ...vitalsObj
      };
    }
  }

  updateRiskScores(patientId, assessmentObj) {
    const patient = this.patients.find(p => p.id === patientId) || this.getActivePatient();
    if (patient && assessmentObj) {
      if (!patient.riskScores) patient.riskScores = {};
      if (assessmentObj.preeclampsia) patient.riskScores.preeclampsia = assessmentObj.preeclampsia;
      if (assessmentObj.gestationalDiabetes) patient.riskScores.gestationalDiabetes = assessmentObj.gestationalDiabetes;
      if (assessmentObj.anemia) patient.riskScores.anemia = assessmentObj.anemia;
      if (assessmentObj.geminiDiagnosisSummary) patient.riskScores.geminiDiagnosisSummary = assessmentObj.geminiDiagnosisSummary;
      if (assessmentObj.clinicalRecommendation) patient.riskScores.clinicalRecommendation = assessmentObj.clinicalRecommendation;
    }
  }

  addChatMessage(patientId, message, triggerNotify = true) {
    const patient = this.patients.find(p => p.id === patientId) || this.getActivePatient();
    if (patient) {
      if (!patient.chatHistory) patient.chatHistory = [];
      patient.chatHistory.push(message);
      if (triggerNotify) {
        this.notify();
      } else {
        localStorage.setItem('nurtura_patients', JSON.stringify(this.patients));
      }
    }
  }
}

export const store = new Store();
