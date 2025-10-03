// ComputerDidiDemo.jsx
// Fastest browser-only demo: STT (Web Speech) + TTS (speechSynthesis) + SVG avatar
// Works best in Chrome/Edge.

import React, { useEffect, useMemo, useRef, useState } from "react";

export default function ComputerDidiDemo() {
  const [mode, setMode] = useState("idle"); // idle | listening | thinking | speaking
  const [partial, setPartial] = useState("");
  const [reply, setReply] = useState("");
  const [lang, setLang] = useState("hi-IN"); // "hi-IN" or "en-IN"
  const [botMode, setBotMode] = useState("local"); // local | echo | api
  const [voiceName, setVoiceName] = useState("");

  const synthRef = useRef(window.speechSynthesis);
  const recognitionRef = useRef(null);
  const talkingTimerRef = useRef(null);

  // Load voices (Chrome loads async)
  const refresh = useRef(0);
  useEffect(() => {
    const id = setInterval(() => {
      const v = synthRef.current.getVoices();
      if (v && v.length) {
        refresh.current++;
        clearInterval(id);
      }
    }, 250);
    return () => clearInterval(id);
  }, []);
  const voices = useMemo(() => synthRef.current.getVoices(), [refresh.current]);

  const pickVoice = () => {
    const all = synthRef.current.getVoices();
    if (!all.length) return null;
    if (voiceName) {
      const byName = all.find(v => v.name === voiceName);
      if (byName) return byName;
    }
    const prefer = (re) => all.find(v => re.test(`${v.lang} ${v.name}`));
    return (
      (lang === "hi-IN" && (prefer(/hi[-_]IN|Hindi|India/i))) ||
      prefer(/en[-_]IN|India English/i) ||
      prefer(/^en/i) ||
      all[0]
    );
  };

  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("SpeechRecognition not supported—use Chrome/Edge, or we can switch to a server STT later.");
      return;
    }
    const r = new SR();
    r.lang = lang;
    r.interimResults = true;
    r.continuous = false;
    r.maxAlternatives = 1;

    r.onstart = () => {
      setMode("listening");
      setPartial("");
    };
    r.onresult = (e) => {
      let text = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
      }
      setPartial(text);
    };
    r.onerror = () => setMode("idle");
    r.onend = async () => {
      const userText = (partial || "").trim();
      if (!userText) { setMode("idle"); return; }
      setMode("thinking");
      const text = await getReply(userText);
      setReply(text);
      speak(text);
    };

    recognitionRef.current = r;
    r.start();
  };

  async function getReply(userText) {
    if (botMode === "api") {
      try {
        const res = await fetch("/api/llm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: userText,
            persona: personaPrompt(lang),
            lang
          })
        });
        const data = await res.json();
        return data.reply || fallbackLocalBot(userText, lang);
      } catch {
        return fallbackLocalBot(userText, lang);
      }
    }
    if (botMode === "local") return fallbackLocalBot(userText, lang);
    return echoBot(userText, lang); // "echo"
  }

  function fallbackLocalBot(userText, l) {
    const t = userText.toLowerCase();
    if (/emergency|bleeding|unconscious|severe|heavy/.test(t)) {
      return l === "hi-IN"
        ? "Yeh sthiti gambhir lag rahi hai. Kripya turant najdiki aspatal ya 108 par sampark karein. Yeh sirf jankari hai, chikitsa salaah nahin."
        : "This sounds serious. Please seek urgent medical help or call your local emergency number. This is information, not medical advice.";
    }
    if (/pregnan|garbh|mahina|period|dawa|medicine|pain|fever|bukhar|nausea|vomit|उल्टी/.test(t)) {
      return l === "hi-IN"
        ? "Samajh gayi. Pani paryapt piyein, aaram karein, aur agar lakshan badhte hain to doctor se milen. Main sadharan margdarshan de sakti hoon, par nidan ke liye doctor ki salaah jaroori hai."
        : "I understand. Please hydrate, rest, and if symptoms worsen see a clinician. I can offer general guidance, but medical advice must come from a doctor.";
    }
    return l === "hi-IN"
      ? "Main Computer Didi hoon. Aap apni samasya batayein—main saral bhasha mein madad karungi."
      : "I’m Computer Didi. Tell me what you need—I’ll guide you in simple language.";
  }

  function echoBot(userText, l) {
    return l === "hi-IN"
      ? `Aapne kaha: “${userText}”. Main samajh gayi. Kripya batayein ki aapko kis baat ki chinta hai.`
      : `You said: “${userText}”. Got it. Tell me what you’re worried about.`;
  }

  function personaPrompt(l) {
    return l === "hi-IN"
      ? "Aap 'Computer Didi' hain—dayalu, saral, bharosemand. Hindi (hi-IN). Chhoti, spasht pangtiyan. Koi nidan nahi; kewal jankari. Emergency mein turant doctor se milne ko kahe."
      : "You are 'Computer Didi'—kind, clear, trustworthy. Indian English (en-IN). Short sentences. General info only; no diagnosis. In emergencies, advise immediate medical care.";
  }

  const speak = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.voice = pickVoice();
    utter.lang = lang;
    utter.rate = lang === "hi-IN" ? 0.95 : 1.0;
    utter.pitch = 1.05;

    utter.onstart = () => {
      setMode("speaking");
      talkingTimerRef.current = window.setInterval(() => {}, 180);
    };
    utter.onend = () => {
      if (talkingTimerRef.current) window.clearInterval(talkingTimerRef.current);
      setMode("idle");
    };
    synthRef.current.cancel();
    synthRef.current.speak(utter);
  };

  const busy = mode === "listening" || mode === "thinking" || mode === "speaking";

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <header style={styles.header}>
          <Avatar mode={mode} />
          <div style={{ flex: 1 }}>
            <h1 style={styles.h1}>Computer Didi</h1>
            <p style={styles.sub}>Maternal-care helper • Real-time voice • Browser-only</p>

            <div style={styles.rowWrap}>
              <select
                style={styles.select}
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label="Language"
              >
                <option value="hi-IN">Hindi (hi-IN)</option>
                <option value="en-IN">English – India (en-IN)</option>
              </select>

              <select
                style={styles.select}
                value={botMode}
                onChange={(e) => setBotMode(e.target.value)}
                aria-label="Bot mode"
              >
                <option value="local">Smart (local rules)</option>
                <option value="api">Server LLM (/api/llm)</option>
                <option value="echo">Echo only</option>
              </select>

              <select
                style={styles.select}
                value={voiceName}
                onChange={(e) => setVoiceName(e.target.value)}
                aria-label="Voice"
              >
                <option value="">Auto voice</option>
                {voices.map((v) => (
                  <option key={`${v.name}-${v.lang}`} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </header>

        <div style={styles.notice}>
          <b>Disclaimer:</b> This is general information, not medical advice. For emergencies
          (heavy bleeding, severe pain, fainting), seek immediate care.
        </div>

        <div style={styles.row}>
          <button onClick={startListening} disabled={busy} style={busy ? styles.btnDisabled : styles.btn}>
            {mode === "idle" && "🎙️ Tap to Talk"}
            {mode === "listening" && "Listening…"}
            {mode === "thinking" && "Thinking…"}
            {mode === "speaking" && "Speaking…"}
          </button>
          <div style={styles.tip}>Tip: Chrome has the most reliable mic support.</div>
        </div>

        {partial && (
          <div style={styles.textLine}>
            <b>You:</b> {partial}
          </div>
        )}
        {reply && (
          <div style={styles.replyBox}>
            <b>Computer Didi:</b> {reply}
          </div>
        )}
      </div>
      {/* tiny CSS for avatar animations */}
      <style>{`
        .mouth.speaking { animation: talk 180ms infinite; }
        .eyeBlink { animation: blink 3.6s infinite; transform-origin: center; }
        @keyframes talk { 0%{rx:6px;ry:3px} 50%{rx:18px;ry:10px} 100%{rx:6px;ry:3px} }
        @keyframes blink { 0%,92%,100%{ry:6px} 95%{ry:0.5px} }
      `}</style>
    </div>
  );
}

function Avatar({ mode }) {
  return (
    <div style={{ width: 180, height: 180, position: "relative", userSelect: "none" }}>
      <svg width="180" height="180" viewBox="0 0 200 200">
        {/* Face */}
        <circle cx="100" cy="100" r="80" fill="#FAD7C8" stroke="#333" strokeWidth="1.5" />
        {/* Dupatta */}
        <path d="M20,70 C60,10 140,10 180,70 L180,150 C140,190 60,190 20,150 Z" fill="#cc2a52" opacity="0.22" />
        {/* Hair */}
        <path d="M30,55 C60,15 140,15 170,55 L170,70 C140,45 60,45 30,70 Z" fill="#3b2b2b" />
        {/* Eyes */}
        <ellipse className="eyeBlink" cx="70" cy="90" rx="6" ry="6" fill="#222" />
        <ellipse className="eyeBlink" cx="130" cy="90" rx="6" ry="6" fill="#222" />
        {/* Nose */}
        <path d="M100,95 C101,105 101,110 98,112" stroke="#8a5a5a" strokeWidth="2" fill="none" />
        {/* Mouth */}
        <ellipse className={`mouth ${mode === "speaking" ? "speaking" : ""}`} cx="100" cy="125" rx="8" ry="3" fill="#c33" />
      </svg>
      <div style={{ position: "absolute", bottom: -24, width: "100%", textAlign: "center", fontSize: 12, color: "#666" }}>
        {mode === "idle" && "Tap to talk"}
        {mode === "listening" && "Listening…"}
        {mode === "thinking" && "Thinking…"}
        {mode === "speaking" && "Speaking…"}
      </div>
    </div>
  );
}

// --- inline styles (simple, no Tailwind) ---
const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(180deg, #fff 0%, #ffe9ee 100%)",
    padding: 24
  },
  card: {
    width: "100%",
    maxWidth: 880,
    borderRadius: 16,
    boxShadow: "0 10px 24px rgba(0,0,0,.06)",
    background: "#fff",
    border: "1px solid #ffd9e2",
    padding: 20
  },
  header: {
    display: "flex",
    gap: 16,
    alignItems: "center"
  },
  h1: { fontSize: 28, margin: 0, color: "#b4234e", fontWeight: 700 },
  sub: { margin: "6px 0 0 0", color: "#6b7280", fontSize: 12 },
  rowWrap: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 },
  select: {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    fontSize: 13
  },
  notice: {
    marginTop: 16,
    background: "rgba(244, 63, 94, 0.06)",
    border: "1px solid #fda4af",
    color: "#374151",
    fontSize: 13,
    padding: 10,
    borderRadius: 12
  },
  row: { display: "flex", alignItems: "center", gap: 10, marginTop: 12 },
  btn: {
    padding: "10px 14px",
    borderRadius: 12,
    background: "#e11d48",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 6px 14px rgba(225,29,72,.25)"
  },
  btnDisabled: {
    padding: "10px 14px",
    borderRadius: 12,
    background: "#9ca3af",
    color: "#fff",
    border: "none",
    cursor: "not-allowed"
  },
  tip: { fontSize: 12, color: "#6b7280" },
  textLine: { marginTop: 8, color: "#374151", fontSize: 14 },
  replyBox: {
    marginTop: 8,
    border: "1px solid #eee",
    borderRadius: 10,
    padding: 10,
    background: "#fff",
    color: "#111827",
    fontSize: 14
  }
};
