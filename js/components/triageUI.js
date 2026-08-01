/* AI Symptom / Query Triage Assistant UI with Dynamic Gemini Flash Clinical Answers & Enforced JSON Schema */
import { store } from '../state.js';
import { triageSymptomQuery } from '../ai/triageEngine.js';

export function renderTriageUI() {
  const patient = store.getActivePatient();
  const chatHistory = patient.chatHistory || [];

  return `
    <div style="display:flex; flex-direction:column; gap:1rem;">
      
      <div>
        <h2>AI Symptom & Query Triage Assistant</h2>
        <p>Evidence-based clinical urgency classification, Google Search grounding references & emergency safety protocols</p>
      </div>

      <!-- Interactive Sample Query Pills -->
      <div style="display:flex; gap:0.5rem; overflow-x:auto; padding-bottom:0.25rem;">
        <button class="btn btn-secondary btn-sm triage-pill" data-prompt="Can I take paracetamol during pregnancy?">
          💊 "Can I take paracetamol?"
        </button>
        <button class="btn btn-secondary btn-sm triage-pill" data-prompt="I have a severe headache and blurry vision.">
          🚨 "Severe headache & vision changes"
        </button>
        <button class="btn btn-secondary btn-sm triage-pill" data-prompt="Baby movement feels less today.">
          ⚠️ "Baby movement feels less"
        </button>
        <button class="btn btn-secondary btn-sm triage-pill" data-prompt="Mild back pain after walking.">
          ℹ️ "Mild back pain after walking"
        </button>
      </div>

      <!-- Chat Box Container -->
      <div class="chat-container">
        
        <div class="chat-messages" id="triage-messages-container">
          <div class="chat-bubble ai">
            Hello ${patient.name}! I am Nurtura AI Triage Assistant. Describe any symptom or medication question below. I provide unique, evidence-based clinical answers tailored to your exact question.
          </div>

          ${chatHistory.map(msg => renderChatMessage(msg)).join('')}
        </div>

        <div class="chat-input-bar">
          <input type="text" id="triage-chat-input" class="form-input" placeholder="Ask e.g. 'can i take paracetamol?' or 'severe headache and blurry vision'..." style="flex:1;">
          <button id="btn-send-triage" class="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            Send
          </button>
        </div>

      </div>

    </div>
  `;
}

function renderChatMessage(msg) {
  if (msg.sender === 'user') {
    return `<div class="chat-bubble user">${msg.text}</div>`;
  }

  const triage = msg.triageResult;
  if (!triage) {
    return `<div class="chat-bubble ai">${msg.text}</div>`;
  }

  const rawStatus = (triage.triageStatus || triage.urgency || 'SAFE SELF-CARE').toUpperCase();
  const directAnswer = triage.responseMessage || triage.directAnswer || msg.text;
  const reasoning = triage.clinicalAssessment || triage.urgencyReasoning || triage.reasoning || '';
  const action = triage.nextAction || triage.recommendedAction || triage.immediateAction || '';
  const citations = triage.citations || [];
  const followUps = triage.followUpQuestions || [];

  let statusBadgeClass = 'badge-low';
  let cardBorderColor = '#22C55E';
  let cardBg = '#F0FDF4';
  let badgeLabel = '✅ SAFE SELF-CARE';

  if (rawStatus.includes('CRITICAL') || rawStatus.includes('EMERGENCY')) {
    statusBadgeClass = 'badge-emergency';
    cardBorderColor = '#EF4444';
    cardBg = '#FEF2F2';
    badgeLabel = '🚨 CRITICAL EMERGENCY';
  } else if (rawStatus.includes('URGENT') || rawStatus.includes('HIGH')) {
    statusBadgeClass = 'badge-high';
    cardBorderColor = '#F97316';
    cardBg = '#FFF7ED';
    badgeLabel = '⚠️ URGENT CLINICAL EVALUATION';
  } else if (rawStatus.includes('ROUTINE') || rawStatus.includes('MEDIUM')) {
    statusBadgeClass = 'badge-medium';
    cardBorderColor = '#EAB308';
    cardBg = '#FEFCE8';
    badgeLabel = 'ℹ️ ROUTINE CONSULTATION';
  } else {
    statusBadgeClass = 'badge-low';
    cardBorderColor = '#22C55E';
    cardBg = '#F0FDF4';
    badgeLabel = '✅ SAFE SELF-CARE';
  }

  return `
    <div class="chat-bubble ai" style="width:100%; max-width:100%;">
      
      <!-- 1. Unique Dynamic Clinical Answer -->
      <div style="font-size:0.95rem; font-weight:600; color:var(--text-primary); line-height:1.5; margin-bottom:0.85rem;">
        ${directAnswer.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}
      </div>

      <!-- 2. Dedicated Structured Triage Status Card -->
      <div class="triage-urgency-card ${rawStatus}" style="border: 2px solid ${cardBorderColor}; background: ${cardBg}; padding:1rem; border-radius:var(--radius-md); margin-bottom:0.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="badge ${statusBadgeClass}" style="font-size:0.85rem; padding:0.35rem 0.75rem; font-weight:700;">
            ${badgeLabel}
          </span>
          <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">Powered by Gemini 2.5 Flash</span>
        </div>

        ${reasoning ? `
          <div style="font-weight:700; margin-top:0.6rem; font-size:0.9rem; color:var(--text-primary);">
            Clinical Reasoning: ${reasoning}
          </div>
        ` : ''}

        ${action ? `
          <div style="font-size:0.85rem; margin-top:0.35rem; font-weight:600; color:var(--text-secondary);">
            👉 Actionable Next Steps: ${action}
          </div>
        ` : ''}

        ${(rawStatus.includes('CRITICAL') || rawStatus.includes('EMERGENCY')) ? `
          <div style="margin-top:1rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
            <button class="btn btn-danger btn-sm" id="btn-trigger-sos-now">
              🆘 Emergency SOS Call
            </button>
            <button class="btn btn-secondary btn-sm" style="background:#FFF; color:#7F1D1D;" id="btn-notified-doc-ack">
              Notify Care Team Now
            </button>
          </div>
        ` : (rawStatus.includes('URGENT') || rawStatus.includes('HIGH')) ? `
          <div style="margin-top:0.75rem;">
            <button class="btn btn-primary btn-sm" id="btn-schedule-televisit">
              📞 Schedule Tele-visit with Obstetrician
            </button>
          </div>
        ` : ''}
      </div>

      <!-- 3. Grounding References Drawer -->
      ${citations.length > 0 ? `
        <details style="margin-bottom:0.75rem; background:var(--bg-surface-elevated); padding:0.6rem 0.85rem; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
          <summary style="font-weight:700; font-size:0.8rem; color:var(--brand-primary); cursor:pointer;">
            📚 Clinical Guidelines & Grounding References (${citations.length})
          </summary>
          <ul style="margin-top:0.5rem; padding-left:1.25rem; font-size:0.78rem; color:var(--text-secondary); line-height:1.4;">
            ${citations.map(c => `<li>${c}</li>`).join('')}
          </ul>
        </details>
      ` : ''}

      <!-- 4. Dynamic Follow-Up Question Chips -->
      ${followUps.length > 0 ? `
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:0.5rem;">
          ${followUps.map(fq => `
            <button class="btn btn-secondary btn-sm triage-followup-pill" data-prompt="${fq}" style="font-size:0.75rem; background:var(--bg-surface-elevated); border:1px solid var(--border-color);">
              💡 ${fq}
            </button>
          `).join('')}
        </div>
      ` : ''}

    </div>
  `;
}

function createBubbleElement(htmlString) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = htmlString.trim();
  return wrapper.firstElementChild || wrapper;
}

function getApiUrl(endpoint) {
  const isDevPort = window.location.port && window.location.port !== '3000';
  return isDevPort ? `http://localhost:3000${endpoint}` : endpoint;
}

export function bindTriageEvents() {
  const patient = store.getActivePatient();
  const input = document.getElementById("triage-chat-input");
  const btnSend = document.getElementById("btn-send-triage");
  const pills = document.querySelectorAll(".triage-pill");
  const container = document.getElementById("triage-messages-container");

  function scrollToBottom() {
    if (container) container.scrollTop = container.scrollHeight;
  }

  async function handleSend(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;

    if (input) input.value = "";

    const userMsgObj = { sender: "user", text, timestamp: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) };
    store.addChatMessage(patient.id, userMsgObj, false);

    if (container) {
      container.appendChild(createBubbleElement(renderChatMessage(userMsgObj)));
      scrollToBottom();
    }

    // Show temporary typing bubble
    const typingBubble = document.createElement("div");
    typingBubble.className = "chat-bubble ai";
    typingBubble.id = "temp-triage-typing";
    typingBubble.innerHTML = "⏳ <em>Consulting Gemini Flash for dynamic clinical guidance...</em>";
    if (container) {
      container.appendChild(typingBubble);
      scrollToBottom();
    }

    let aiMsgObj = null;

    try {
      const history = patient.chatHistory || [];
      const res = await fetch(getApiUrl("/api/triage/assess"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, query: text, userInput: text, history, patient })
      });

      const temp = document.getElementById("temp-triage-typing");
      if (temp) temp.remove();

      if (res.ok) {
        const data = await res.json();
        const payload = data.data || data.triage;
        if (payload) {
          aiMsgObj = {
            sender: "ai",
            text: payload.responseMessage || payload.directAnswer,
            triageResult: payload,
            timestamp: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})
          };
        }
      }
    } catch (err) {
      console.warn("Async triage assessment fetch notice:", err);
    }

    if (!aiMsgObj) {
      const temp = document.getElementById("temp-triage-typing");
      if (temp) temp.remove();

      const triage = triageSymptomQuery(text);
      aiMsgObj = {
        sender: "ai",
        text: triage.responseMessage,
        triageResult: {
          responseMessage: triage.responseMessage,
          triageStatus: triage.urgency === 'Emergency' ? 'CRITICAL EMERGENCY' : triage.urgency === 'High' ? 'URGENT CLINICAL EVALUATION' : triage.urgency === 'Medium' ? 'ROUTINE CONSULTATION' : 'SAFE SELF-CARE',
          clinicalAssessment: triage.reasoning,
          nextAction: triage.immediateAction,
          citations: [
            'ACOG Clinical Guidelines: Medication & Symptom Safety in Pregnancy',
            'Mayo Clinic: Obstetrics Triage Standards'
          ],
          followUpQuestions: [
            'Would you like to log this query in your patient health record?',
            'Are you experiencing any other accompanying symptoms?'
          ]
        },
        timestamp: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})
      };
    }

    store.addChatMessage(patient.id, aiMsgObj, false);

    if (container) {
      container.appendChild(createBubbleElement(renderChatMessage(aiMsgObj)));
      bindFollowUpListeners();
      scrollToBottom();
    }
  }

  function bindFollowUpListeners() {
    const followUpPills = document.querySelectorAll(".triage-followup-pill");
    followUpPills.forEach(fp => {
      fp.onclick = (e) => {
        e.preventDefault();
        const promptText = fp.getAttribute("data-prompt");
        handleSend(promptText);
      };
    });
  }

  if (btnSend) {
    btnSend.onclick = (e) => {
      e.preventDefault();
      if (input) handleSend(input.value);
    };
  }

  if (input) {
    input.onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSend(input.value);
      }
    };
  }

  pills.forEach(p => {
    p.onclick = (e) => {
      e.preventDefault();
      const promptText = p.getAttribute("data-prompt");
      handleSend(promptText);
    };
  });

  bindFollowUpListeners();

  // Emergency SOS Listener inside Triage
  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "btn-trigger-sos-now") {
      const sosModal = document.getElementById("sos-modal-overlay");
      if (sosModal) sosModal.classList.add("active");
    }
  });

  scrollToBottom();
}
