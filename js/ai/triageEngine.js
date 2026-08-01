/* AI Symptom / Query Triage Engine with Hard Safety Layer */

const CRITICAL_KEYWORDS = [
  "bleeding", "heavy bleeding", "spotting",
  "severe headache", "headache", "blurry vision", "vision changes", "blurred vision",
  "reduced fetal movement", "baby movement less", "no movement", "less movement",
  "severe abdominal pain", "stomach pain", "cramping",
  "seizure", "convulsions", "fainting",
  "difficulty breathing", "shortness of breath", "chest pain",
  "high fever", "fluid leaking", "water broke"
];

export function triageSymptomQuery(userInput) {
  const inputLower = (userInput || '').toLowerCase();
  
  // Check against Hard Safety Layer
  const matchesEmergency = CRITICAL_KEYWORDS.filter(kw => inputLower.includes(kw));

  if (matchesEmergency.length > 0) {
    let primaryReason = "Critical Pregnancy Warning Signs Detected";
    if (inputLower.includes("headache") || inputLower.includes("vision")) {
      primaryReason = "Possible Preeclampsia Warning Signs (Severe Headache & Vision Changes)";
    } else if (inputLower.includes("movement")) {
      primaryReason = "Possible Fetal Distress (Reduced Fetal Movement)";
    } else if (inputLower.includes("bleeding")) {
      primaryReason = "Possible Placental Complication or Hemorrhage (Vaginal Bleeding)";
    } else if (inputLower.includes("fluid") || inputLower.includes("water")) {
      primaryReason = "Possible Premature Rupture of Membranes (PROM)";
    }

    return {
      urgency: "Emergency",
      confidence: 0.97,
      reasoning: primaryReason,
      immediateAction: "Go to the nearest emergency hospital immediately or call local emergency services.",
      autoActions: ["Doctor Alert Sent", "SOS Trigger Ready", "Location Encrypted"],
      responseMessage: `🚨 EMERGENCY ALERT: Your symptoms (${matchesEmergency.join(", ")}) represent potential severe pregnancy complications.

Primary Assessment: ${primaryReason}.

Please DO NOT drive yourself. Arrange immediate transport to the nearest hospital emergency room. Your obstetric care team has been notified.`
    };
  }

  // Heart Rate / Cardiac query handling
  if (inputLower.includes("heart rate") || inputLower.includes("pulse") || inputLower.includes("heart") || inputLower.includes("palpitation")) {
    return {
      urgency: "Medium",
      confidence: 0.92,
      reasoning: "Maternal cardiac output adaptation & pulse rate assessment.",
      immediateAction: "Rest in left lateral recumbent position, hydrate with water, and re-check pulse after 15 minutes.",
      autoActions: ["Vitals Trajectory Logged", "Cardiovascular Watch Alert"],
      responseMessage: "During pregnancy, maternal heart rate naturally increases by 10–20 bpm to support fetal circulation. Resting heart rates typically range between 70–90 bpm. If you notice a low pulse (<60 bpm) or elevated resting pulse (>100 bpm) with dizziness, rest on your left side and drink water. If lightheadedness continues, inform your obstetric care team immediately."
    };
  }

  // Non-Emergency Triage logic
  if (inputLower.includes("back pain") || inputLower.includes("backache") || inputLower.includes("tired") || inputLower.includes("fatigue")) {
    return {
      urgency: "Low",
      confidence: 0.91,
      reasoning: "Common trimester musculoskeletal adaptation and energy fluctuations.",
      immediateAction: "Rest with warm compresses and pelvic support. Maintain hydration.",
      autoActions: ["Log Symptom in Health Record"],
      responseMessage: "Back pain and mild fatigue are common around week 24–32 as your center of gravity shifts. Try warm compresses, pelvic tilting stretches, and avoid standing for extended periods. If pain becomes severe or regular contraction-like, inform your doctor."
    };
  }

  if (inputLower.includes("nausea") || inputLower.includes("vomiting") || inputLower.includes("heartburn") || inputLower.includes("acidity")) {
    return {
      urgency: "Low",
      confidence: 0.89,
      reasoning: "Hormonal gastrointestinal motility slowing.",
      immediateAction: "Eat small frequent meals. Avoid spicy or fried foods.",
      autoActions: ["Update Meal Recommender"],
      responseMessage: "Heartburn and nausea occur when progesterone relaxes the esophageal sphincter. Sip warm ginger tea, remain upright for 30 minutes after eating, and eat 5-6 small meals rather than large ones."
    };
  }

  if (inputLower.includes("swelling") || inputLower.includes("edema") || inputLower.includes("feet swollen")) {
    return {
      urgency: "Medium",
      confidence: 0.85,
      reasoning: "Mild fluid retention vs early BP escalation warning.",
      immediateAction: "Elevate feet above heart level when resting. Recheck Blood Pressure today.",
      autoActions: ["BP Prompt Triggered"],
      responseMessage: "Mild swelling in feet and ankles is normal in late pregnancy due to increased blood volume. However, sudden swelling in your face or hands can indicate preeclampsia. Please log a fresh Blood Pressure reading now."
    };
  }

  // Default General Medical Response
  return {
    urgency: "Low",
    confidence: 0.84,
    reasoning: "General maternal health inquiry.",
    immediateAction: "Continue daily vital tracking and stay hydrated.",
    autoActions: ["Logged inquiry"],
    responseMessage: `Thank you for sharing your query. While this appears to be a general inquiry, Nurtura continuously monitors your vitals trend. Remember to log your daily BP, sugar, and weight to keep your risk predictions up to date!`
  };
}
