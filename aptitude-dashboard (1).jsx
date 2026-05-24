import { useState, useCallback } from "react";

const TOPICS = [
  { id: 1, category: "Quantitative", topic: "Percentages", difficulty: "Easy", targetDate: "Week 1", status: false, formula: "P% of X = (P×X)/100 | Change% = (Diff/Original)×100", weeklyPlan: 1, weight: "High" },
  { id: 2, category: "Quantitative", topic: "Time, Speed & Distance", difficulty: "Medium", targetDate: "Week 1", status: false, formula: "D=S×T | Relative Speed (opp) = S1+S2 | (same) = |S1-S2|", weeklyPlan: 1, weight: "High" },
  { id: 3, category: "Quantitative", topic: "Profit & Loss", difficulty: "Easy", targetDate: "Week 1", status: false, formula: "Profit% = (P/CP)×100 | SP = CP×(1+P%/100)", weeklyPlan: 1, weight: "Medium" },
  { id: 4, category: "Quantitative", topic: "Time & Work", difficulty: "Medium", targetDate: "Week 2", status: false, formula: "Work = 1/Days | Combined: 1/A + 1/B = 1/T", weeklyPlan: 2, weight: "High" },
  { id: 5, category: "Quantitative", topic: "Number Systems", difficulty: "Hard", targetDate: "Week 2", status: false, formula: "Divisibility rules | HCF×LCM = A×B | Base conversions", weeklyPlan: 2, weight: "High" },
  { id: 6, category: "Logical", topic: "Seating Arrangements", difficulty: "Hard", targetDate: "Week 2", status: false, formula: "Circular: (n-1)! | Linear: n! | Draw table/circle diagram", weeklyPlan: 2, weight: "High" },
  { id: 7, category: "Logical", topic: "Syllogisms", difficulty: "Medium", targetDate: "Week 3", status: false, formula: "All A=B + All B=C means All A=C | Use Venn diagrams", weeklyPlan: 3, weight: "High" },
  { id: 8, category: "Logical", topic: "Series (Number/Letter)", difficulty: "Medium", targetDate: "Week 1", status: false, formula: "Look for +n, xn, squares, cubes, Fibonacci, alternating patterns", weeklyPlan: 1, weight: "Medium" },
  { id: 9, category: "Logical", topic: "Blood Relations", difficulty: "Easy", targetDate: "Week 1", status: false, formula: "Draw family tree | M=Male F=Female | Trace relations step-by-step", weeklyPlan: 1, weight: "Medium" },
  { id: 10, category: "Logical", topic: "Coding-Decoding", difficulty: "Easy", targetDate: "Week 1", status: false, formula: "Letter shift (A=1,Z=26) | ASCII offset | Pattern in word positions", weeklyPlan: 1, weight: "Medium" },
  { id: 11, category: "Verbal", topic: "Reading Comprehension", difficulty: "Medium", targetDate: "Week 3", status: false, formula: "Skim first | Find topic sentence | Answer from passage only", weeklyPlan: 3, weight: "High" },
  { id: 12, category: "Verbal", topic: "Grammar & Error Spotting", difficulty: "Medium", targetDate: "Week 3", status: false, formula: "Subject-verb agreement | Tense consistency | Articles (a/an/the)", weeklyPlan: 3, weight: "High" },
  { id: 13, category: "Verbal", topic: "Vocabulary (Synonyms/Antonyms)", difficulty: "Easy", targetDate: "Week 2", status: false, formula: "Root words | Prefixes (un-, dis-, pre-) | Daily 10 new words", weeklyPlan: 2, weight: "Medium" },
  { id: 14, category: "Verbal", topic: "Sentence Completion/Para Jumbles", difficulty: "Medium", targetDate: "Week 3", status: false, formula: "Identify topic sentence | Look for connectives (however, therefore) | Check pronoun references", weeklyPlan: 3, weight: "High" },
  { id: 15, category: "Verbal", topic: "Data Interpretation", difficulty: "Hard", targetDate: "Week 4", status: false, formula: "Approximate first | % change = (New-Old)/Old x 100 | Bar/Pie/Table reading", weeklyPlan: 4, weight: "High" },
];

const COMPANIES = [
  { name: "TCS", color: "#0049a3", accent: "#00b4d8", sections: { Quantitative: 30, Logical: 35, Verbal: 35 }, pattern: "TCS NQT — 3 sections, 90 min total. No sectional cutoff but overall cutoff applies.", timePerQ: "~90s/Quant | ~75s/Logical | ~60s/Verbal", mustPass: ["Number Systems", "Series", "Syllogisms", "Reading Comprehension", "Coding-Decoding"], tips: "Accuracy over Speed. DI not heavy but RC is very lengthy. Practice mock NQTs on PrepInsta.", difficulty: "Moderate" },
  { name: "Infosys", color: "#007cc2", accent: "#00d4a0", sections: { Quantitative: 25, Logical: 40, Verbal: 35 }, pattern: "InfyTQ — Puzzle-heavy logical section. 95 min, 3 sections.", timePerQ: "~100s/Quant | ~80s/Logical | ~65s/Verbal", mustPass: ["Seating Arrangements", "Time & Work", "Syllogisms", "Reading Comprehension", "Data Interpretation"], tips: "Logical is the killer section. Practice arrangements daily. Verbal is straightforward if grammar basics are solid.", difficulty: "Moderate-Hard" },
  { name: "Accenture", color: "#a100ff", accent: "#ff6b6b", sections: { Quantitative: 20, Logical: 45, Verbal: 35 }, pattern: "Accenture Placement Test — 3 sections, 90 min. Puzzle and reasoning heavy.", timePerQ: "~90s/Quant | ~70s/Logical | ~65s/Verbal", mustPass: ["Seating Arrangements", "Syllogisms", "Time Speed Distance", "Sentence Completion", "Series"], tips: "Puzzles and arrangements dominate. Quant is relatively easy — score max here to compensate. RC passages are short.", difficulty: "Moderate" },
  { name: "Wipro", color: "#341f97", accent: "#ffd32a", sections: { Quantitative: 35, Logical: 30, Verbal: 35 }, pattern: "WILP/Elite NLTH — 3 sections, 60 min. Lower difficulty vs TCS/Infosys.", timePerQ: "~75s/Quant | ~70s/Logical | ~55s/Verbal", mustPass: ["Percentages", "Profit & Loss", "Blood Relations", "Grammar", "Vocabulary"], tips: "Easiest among the big 5. Focus on accuracy — most questions are textbook-level. Don't overthink.", difficulty: "Easy-Moderate" },
  { name: "Cognizant", color: "#0033a0", accent: "#00c4b4", sections: { Quantitative: 30, Logical: 35, Verbal: 35 }, pattern: "GenC / GenC Next — 2 levels. GenC Next is harder with additional coding round.", timePerQ: "~85s/Quant | ~75s/Logical | ~60s/Verbal", mustPass: ["Time & Work", "Syllogisms", "Coding-Decoding", "Reading Comprehension", "Number Systems"], tips: "GenC vs GenC Next — choose wisely. GenC Next needs coding skills too (Java/Python). Aptitude similar to TCS difficulty.", difficulty: "Moderate" },
];

const WEEKS = [
  { week: 1, label: "Week 1", dates: "Days 1-7", theme: "Quick Wins + Foundation", topics: ["Percentages", "Time, Speed & Distance", "Profit & Loss", "Series (Number/Letter)", "Blood Relations", "Coding-Decoding"], milestone: "Complete 50 MCQs per topic via dashboard. Mock test: Wipro-level aptitude set.", color: "#00c4b4" },
  { week: 2, label: "Week 2", dates: "Days 8-14", theme: "Core Quantitative + Vocab", topics: ["Time & Work", "Number Systems", "Seating Arrangements", "Vocabulary (Synonyms/Antonyms)"], milestone: "Timed sectional test: 30 Quant + 15 Logical in 40 min. Accuracy 70% or more.", color: "#ffd32a" },
  { week: 3, label: "Week 3", dates: "Days 15-21", theme: "Verbal Mastery + Logical Push", topics: ["Syllogisms", "Reading Comprehension", "Grammar & Error Spotting", "Sentence Completion/Para Jumbles"], milestone: "Full verbal mock: 35 Qs in 35 min. Logical speed: 1 arrangement set under 8 min.", color: "#ff6b6b" },
  { week: 4, label: "Week 4", dates: "Days 22-28", theme: "Integration + Company Mocks", topics: ["Data Interpretation", "Full Revision of all 15 topics"], milestone: "3 full company-pattern mocks (TCS, Infosys, Cognizant). Target: 75% overall.", color: "#a100ff" },
];

const catColors = {
  Quantitative: { border: "#00b4d8", tag: "#00b4d8" },
  Logical: { border: "#ffd32a", tag: "#ffd32a" },
  Verbal: { border: "#a100ff", tag: "#a100ff" },
};
const diffColors = { Easy: "#00c4b4", Medium: "#ffd32a", Hard: "#ff6b6b" };

function QuizModal({ topic, onClose }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [started, setStarted] = useState(false);
  const [batchNum, setBatchNum] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  const generateBatch = useCallback(async (batchIdx, existing) => {
    const isFirst = batchIdx === 1;
    if (isFirst) setLoading(true); else setLoadingMore(true);
    const alreadyHave = existing.length > 0
      ? "Already generated these question starts: " + existing.slice(0,5).map(q => q.question.substring(0,30)).join(" | ") + ". Make new ones DIFFERENT."
      : "";
    const prompt = `Generate exactly 10 unique MCQs for campus placement aptitude topic: "${topic.topic}" (${topic.category}).
Batch ${batchIdx} of 5 (questions ${(batchIdx-1)*10+1} to ${batchIdx*10}).
${alreadyHave}
Indian campus placement level (TCS, Infosys, Accenture, Wipro, Cognizant style).
Mix: 3 easy, 4 medium, 3 hard. Real numbers for quant. Clear premises for logical. Real English for verbal.
Each question: exactly 4 options, 1 correct. Explanation: 1-3 sentences showing key step or trick.
Respond ONLY with valid JSON array, no markdown, no preamble, no trailing text:
[{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"correct":0,"explanation":"..."}]
correct is 0-indexed.`;
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
      });
      const data = await resp.json();
      const raw = data.content?.map(b => b.text || "").join("").trim();
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      return Array.isArray(parsed) ? parsed.slice(0, 10) : [];
    } catch { return []; }
    finally { if (isFirst) setLoading(false); else setLoadingMore(false); }
  }, [topic]);

  const startQuiz = useCallback(async () => {
    setStarted(true);
    setScore(0);
    setCurrentQ(0);
    setSelected(null);
    setRevealed(false);
    setFinished(false);
    setAnswers([]);
    setBatchNum(1);
    const qs = await generateBatch(1, []);
    setQuestions(qs);
  }, [generateBatch]);

  const handleSelect = (idx) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
    const isCorrect = idx === questions[currentQ].correct;
    if (isCorrect) setScore(s => s + 1);
    setAnswers(prev => [...prev, { isCorrect }]);
  };

  const nextQ = async () => {
    const next = currentQ + 1;
    if (next >= questions.length) {
      const nextBatch = batchNum + 1;
      if (nextBatch <= 5) {
        setBatchNum(nextBatch);
        const more = await generateBatch(nextBatch, questions);
        setQuestions(prev => [...prev, ...more]);
        setCurrentQ(next);
        setSelected(null);
        setRevealed(false);
      } else {
        setFinished(true);
      }
    } else {
      setCurrentQ(next);
      setSelected(null);
      setRevealed(false);
    }
  };

  const q = questions[currentQ];
  const attemptedCount = answers.length;
  const accuracy = attemptedCount > 0 ? Math.round((score / attemptedCount) * 100) : 0;
  const c = catColors[topic.category];

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16, backdropFilter: "blur(6px)" }}>
      <div style={{ background: "#070d1a", border: "1px solid #1a3a5c", borderRadius: 14, width: "100%", maxWidth: 680, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 0 80px rgba(0,180,216,0.12)" }}>

        {/* Modal header */}
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #1a3a5c", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: "#070d1a", zIndex: 10 }}>
          <div>
            <div style={{ fontSize: 10, color: "#00b4d8", letterSpacing: 3, textTransform: "uppercase" }}>MCQ Practice Engine</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginTop: 2 }}>{topic.topic}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {started && !finished && attemptedCount > 0 && (
              <div style={{ fontSize: 12, color: "#4a7a9b" }}>
                Score: <span style={{ color: "#00c4b4", fontWeight: 700 }}>{score}</span>/{attemptedCount} ({accuracy}%)
              </div>
            )}
            <button onClick={onClose} style={{ background: "none", border: "1px solid #1a3a5c", color: "#4a7a9b", cursor: "pointer", borderRadius: 6, padding: "5px 14px", fontFamily: "inherit", fontSize: 12 }}>X Close</button>
          </div>
        </div>

        <div style={{ padding: "24px" }}>
          {/* Start screen */}
          {!started && (
            <div style={{ textAlign: "center", padding: "32px 20px" }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>🎯</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{topic.topic}</div>
              <div style={{ fontSize: 13, color: "#4a7a9b", marginBottom: 6 }}>50 AI-generated questions — Campus placement difficulty</div>
              <div style={{ fontSize: 12, color: "#4a7a9b", marginBottom: 28, lineHeight: 1.7 }}>
                Questions load in batches of 10. After selecting an option, the correct answer and a clear explanation appear instantly.
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 28 }}>
                {[{ l: "Difficulty", v: topic.difficulty, col: diffColors[topic.difficulty] }, { l: "Category", v: topic.category, col: c.tag }, { l: "Target", v: topic.targetDate, col: "#a100ff" }].map(s => (
                  <div key={s.l} style={{ padding: 14, borderRadius: 8, background: "#0a1628", border: `1px solid ${s.col}33` }}>
                    <div style={{ fontSize: 10, color: "#4a7a9b", marginBottom: 4 }}>{s.l}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: s.col }}>{s.v}</div>
                  </div>
                ))}
              </div>
              <button onClick={startQuiz} style={{ padding: "14px 44px", borderRadius: 8, border: "none", background: "linear-gradient(135deg, #00b4d8, #a100ff)", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: 1 }}>
                Start 50 Questions
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>⚙</div>
              <div style={{ fontSize: 14, color: "#00b4d8", marginBottom: 6 }}>Generating questions for {topic.topic}...</div>
              <div style={{ fontSize: 12, color: "#4a7a9b" }}>Crafting placement-level MCQs with explanations</div>
            </div>
          )}

          {/* Question view */}
          {started && !loading && !finished && q && (
            <div>
              {/* Progress */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#4a7a9b", marginBottom: 5 }}>
                  <span>Question {currentQ + 1} of 50</span>
                  <span>Accuracy: {accuracy}%{loadingMore ? " — Loading next batch..." : ""}</span>
                </div>
                <div style={{ height: 4, background: "#1a2d42", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ width: `${((currentQ + 1) / 50) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${c.tag}, #a100ff)`, transition: "width 0.4s" }} />
                </div>
              </div>

              {/* Question */}
              <div style={{ padding: "16px 20px", borderRadius: 10, background: "#0a1628", border: "1px solid #1a3a5c", marginBottom: 14 }}>
                <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 2, marginBottom: 8 }}>QUESTION {currentQ + 1}</div>
                <div style={{ fontSize: 14, color: "#e0e8f0", lineHeight: 1.75 }}>{q.question}</div>
              </div>

              {/* Options */}
              <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
                {q.options.map((opt, idx) => {
                  let border = "#1a3a5c", bg = "transparent", col = "#c0d4e8", icon = null;
                  if (revealed) {
                    if (idx === q.correct) { border = "#00c4b4"; bg = "rgba(0,196,180,0.1)"; col = "#00c4b4"; icon = "✓"; }
                    else if (idx === selected) { border = "#ff6b6b"; bg = "rgba(255,107,107,0.1)"; col = "#ff6b6b"; icon = "✗"; }
                    else { col = "#3a5a72"; }
                  }
                  return (
                    <button key={idx} onClick={() => handleSelect(idx)} style={{ padding: "12px 16px", borderRadius: 8, border: `1px solid ${border}`, background: bg, color: col, cursor: revealed ? "default" : "pointer", fontFamily: "inherit", fontSize: 13, textAlign: "left", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 10 }}>
                      {icon && <span style={{ fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{icon}</span>}
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {revealed && (
                <div style={{ padding: "14px 16px", borderRadius: 8, background: selected === q.correct ? "rgba(0,196,180,0.08)" : "rgba(255,107,107,0.08)", border: `1px solid ${selected === q.correct ? "#00c4b4" : "#ff6b6b"}44`, marginBottom: 14 }}>
                  <div style={{ fontSize: 10, letterSpacing: 2, marginBottom: 6, color: selected === q.correct ? "#00c4b4" : "#ff6b6b", fontWeight: 700 }}>
                    {selected === q.correct ? "CORRECT! —" : "WRONG —"} EXPLANATION
                  </div>
                  <div style={{ fontSize: 13, color: "#c0d4e8", lineHeight: 1.75, marginBottom: 8 }}>{q.explanation}</div>
                  <div style={{ fontSize: 11, color: "#4a7a9b" }}>
                    Correct answer: <strong style={{ color: "#00c4b4" }}>{q.options[q.correct]}</strong>
                  </div>
                </div>
              )}

              {revealed && (
                <button onClick={nextQ} style={{ width: "100%", padding: 13, borderRadius: 8, border: "none", background: currentQ + 1 >= 50 ? "linear-gradient(135deg, #00c4b4, #00b4d8)" : "#1a3a5c", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: 1 }}>
                  {currentQ + 1 >= 50 ? "Finish Quiz" : "Next Question"}
                </button>
              )}
            </div>
          )}

          {/* Results */}
          {finished && (
            <div style={{ textAlign: "center", padding: "24px 20px" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{accuracy >= 80 ? "🏆" : accuracy >= 60 ? "👍" : "📚"}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Quiz Complete!</div>
              <div style={{ fontSize: 13, color: "#4a7a9b", marginBottom: 24 }}>{topic.topic} · {attemptedCount} questions</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }}>
                {[{ l: "Score", v: `${score}/${attemptedCount}`, col: "#00b4d8" }, { l: "Accuracy", v: `${accuracy}%`, col: accuracy >= 80 ? "#00c4b4" : accuracy >= 60 ? "#ffd32a" : "#ff6b6b" }, { l: "Wrong", v: attemptedCount - score, col: "#ff6b6b" }].map(s => (
                  <div key={s.l} style={{ padding: "16px 12px", borderRadius: 8, background: "#0a1628", border: `1px solid ${s.col}33` }}>
                    <div style={{ fontSize: 10, color: "#4a7a9b", marginBottom: 6 }}>{s.l}</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: s.col }}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "14px 16px", borderRadius: 8, background: "#0a1628", border: "1px solid #1a3a5c", marginBottom: 20, textAlign: "left" }}>
                <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 2, marginBottom: 6 }}>VERDICT</div>
                <div style={{ fontSize: 13, color: "#c0d4e8", lineHeight: 1.75 }}>
                  {accuracy >= 80 ? `Solid work. You are placement-ready on ${topic.topic}. Move to the next topic.`
                    : accuracy >= 60 ? `Decent but inconsistent. Review wrong answers and retake. Target 80% before moving on.`
                    : `Needs work. Revisit the formula sheet, solve 20 problems manually, then retake. Don't skip this.`}
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                <button onClick={startQuiz} style={{ padding: "12px 28px", borderRadius: 8, border: "1px solid #1a3a5c", background: "transparent", color: "#c0d4e8", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600 }}>Retry</button>
                <button onClick={onClose} style={{ padding: "12px 28px", borderRadius: 8, border: "none", background: "linear-gradient(135deg, #00b4d8, #a100ff)", color: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 700 }}>Done</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AptitudeDashboard() {
  const [topics, setTopics] = useState(TOPICS);
  const [activeTab, setActiveTab] = useState("tracker");
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [filterCat, setFilterCat] = useState("All");
  const [quizTopic, setQuizTopic] = useState(null);

  const toggleStatus = (id) => setTopics(prev => prev.map(t => t.id === id ? { ...t, status: !t.status } : t));
  const completed = topics.filter(t => t.status).length;
  const pct = Math.round((completed / topics.length) * 100);
  const filtered = filterCat === "All" ? topics : topics.filter(t => t.category === filterCat);

  return (
    <div style={{ fontFamily: "'DM Mono','Courier New',monospace", background: "#070d1a", minHeight: "100vh", color: "#e0e8f0" }}>
      {quizTopic && <QuizModal topic={quizTopic} onClose={() => setQuizTopic(null)} />}

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#0a1628 0%,#0d2137 50%,#0a1628 100%)", borderBottom: "1px solid #1a3a5c", padding: "22px 28px 0", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 4, color: "#00b4d8", marginBottom: 4 }}>CAMPUS PLACEMENT COMMAND CENTER</div>
            <h1 style={{ margin: 0, fontSize: 21, fontWeight: 700, color: "#fff" }}>Aptitude Mastery Dashboard</h1>
            <div style={{ fontSize: 11, color: "#4a7a9b", marginTop: 2 }}>TCS · Infosys · Accenture · Wipro · Cognizant — 2026 Batch</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: "#4a7a9b", marginBottom: 5 }}>OVERALL PROGRESS</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 150, height: 8, background: "#1a2d42", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#00b4d8,#a100ff)", borderRadius: 4, transition: "width 0.5s" }} />
              </div>
              <span style={{ fontSize: 20, fontWeight: 700, color: pct === 100 ? "#00c4b4" : "#fff" }}>{pct}%</span>
            </div>
            <div style={{ fontSize: 10, color: "#4a7a9b", marginTop: 3 }}>{completed}/{topics.length} topics done</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 0, marginTop: 18 }}>
          {[{ id: "tracker", label: "Topic Tracker" }, { id: "schedule", label: "4-Week Plan" }, { id: "companies", label: "Company Intel" }].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: "10px 20px", fontSize: 13, fontFamily: "inherit", color: activeTab === tab.id ? "#00b4d8" : "#4a7a9b", borderBottom: activeTab === tab.id ? "2px solid #00b4d8" : "2px solid transparent", fontWeight: activeTab === tab.id ? 700 : 400, transition: "all 0.2s" }}>{tab.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "22px 28px" }}>

        {/* TRACKER */}
        {activeTab === "tracker" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap", alignItems: "center" }}>
              {["All", "Quantitative", "Logical", "Verbal"].map(cat => (
                <button key={cat} onClick={() => setFilterCat(cat)} style={{ padding: "5px 14px", borderRadius: 20, border: "1px solid", background: filterCat === cat ? "#00b4d8" : "transparent", borderColor: filterCat === cat ? "#00b4d8" : "#1a3a5c", color: filterCat === cat ? "#070d1a" : "#4a7a9b", cursor: "pointer", fontSize: 12, fontFamily: "inherit", fontWeight: filterCat === cat ? 700 : 400 }}>{cat}</button>
              ))}
              <span style={{ marginLeft: "auto", fontSize: 10, color: "#4a7a9b" }}>Checkbox = mark done | 50 MCQs button = launch quiz</span>
            </div>

            {["Quantitative", "Logical", "Verbal"].map(cat => {
              const catTopics = filtered.filter(t => t.category === cat);
              if (!catTopics.length) return null;
              const c = catColors[cat];
              return (
                <div key={cat} style={{ marginBottom: 26 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <div style={{ fontSize: 10, letterSpacing: 3, color: c.tag, textTransform: "uppercase", fontWeight: 700 }}>◆ {cat} Aptitude</div>
                    <div style={{ flex: 1, height: 1, background: c.border, opacity: 0.25 }} />
                    <div style={{ fontSize: 10, color: "#4a7a9b" }}>{catTopics.filter(t => t.status).length}/{catTopics.length} done</div>
                  </div>
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 780 }}>
                      <thead>
                        <tr style={{ fontSize: 10, letterSpacing: 1, color: "#4a7a9b", textTransform: "uppercase" }}>
                          <th style={{ padding: "7px 10px", textAlign: "left", width: 32 }}></th>
                          <th style={{ padding: "7px 10px", textAlign: "left" }}>Topic</th>
                          <th style={{ padding: "7px 10px", textAlign: "center" }}>Difficulty</th>
                          <th style={{ padding: "7px 10px", textAlign: "center" }}>Target</th>
                          <th style={{ padding: "7px 10px", textAlign: "left" }}>Key Formula / Shortcut</th>
                          <th style={{ padding: "7px 10px", textAlign: "center" }}>Weight</th>
                          <th style={{ padding: "7px 10px", textAlign: "center" }}>MCQ Practice</th>
                        </tr>
                      </thead>
                      <tbody>
                        {catTopics.map((t, i) => (
                          <tr key={t.id} style={{ background: t.status ? "rgba(0,196,180,0.05)" : i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)", opacity: t.status ? 0.6 : 1 }}>
                            <td style={{ padding: "10px 10px" }}>
                              <div onClick={() => toggleStatus(t.id)} style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${t.status ? "#00c4b4" : c.border}`, background: t.status ? "#00c4b4" : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#070d1a" }}>{t.status ? "✓" : ""}</div>
                            </td>
                            <td style={{ padding: "10px 10px", fontSize: 13, fontWeight: 600, color: "#e0e8f0" }}>{t.topic}</td>
                            <td style={{ padding: "10px 10px", textAlign: "center" }}>
                              <span style={{ fontSize: 10, padding: "2px 9px", borderRadius: 10, background: `${diffColors[t.difficulty]}22`, color: diffColors[t.difficulty], border: `1px solid ${diffColors[t.difficulty]}44`, fontWeight: 700 }}>{t.difficulty}</span>
                            </td>
                            <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 11, color: c.tag }}>{t.targetDate}</td>
                            <td style={{ padding: "10px 10px", fontSize: 11, color: "#8aa8c0", maxWidth: 260 }}>{t.formula}</td>
                            <td style={{ padding: "10px 10px", textAlign: "center" }}>
                              <span style={{ fontSize: 10, color: t.weight === "High" ? "#ff6b6b" : "#ffd32a", fontWeight: 700 }}>{t.weight === "High" ? "High" : "Med"}</span>
                            </td>
                            <td style={{ padding: "10px 10px", textAlign: "center" }}>
                              <button onClick={() => setQuizTopic(t)} style={{ padding: "5px 14px", borderRadius: 6, border: `1px solid ${c.border}55`, background: `${c.border}10`, color: c.tag, cursor: "pointer", fontFamily: "inherit", fontSize: 11, fontWeight: 700, transition: "all 0.2s" }}>
                                🎯 50 MCQs
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* SCHEDULE */}
        {activeTab === "schedule" && (
          <div>
            <div style={{ marginBottom: 22 }}>
              <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 3, marginBottom: 4 }}>4-WEEK SPRINT</div>
              <h2 style={{ margin: 0, fontSize: 18, color: "#fff" }}>Campus Aptitude Study Plan</h2>
              <p style={{ margin: "5px 0 0", fontSize: 12, color: "#4a7a9b" }}>2 hrs/day aptitude + 3 hrs Java. Click Quiz on any topic to jump into MCQs directly.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2, marginBottom: 24, borderRadius: 8, overflow: "hidden" }}>
              {WEEKS.map(w => (
                <div key={w.week} style={{ background: `${w.color}22`, borderTop: `3px solid ${w.color}`, padding: "10px 14px" }}>
                  <div style={{ fontSize: 10, color: w.color, letterSpacing: 2, fontWeight: 700 }}>{w.label.toUpperCase()}</div>
                  <div style={{ fontSize: 11, color: "#8aa8c0", marginTop: 2 }}>{w.dates}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 14 }}>
              {WEEKS.map(w => (
                <div key={w.week} style={{ background: "#0a1628", border: `1px solid ${w.color}44`, borderRadius: 10, overflow: "hidden" }}>
                  <div style={{ background: `${w.color}18`, borderBottom: `1px solid ${w.color}44`, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: w.color }}>{w.label}</div>
                      <div style={{ fontSize: 11, color: "#8aa8c0" }}>{w.dates} — {w.theme}</div>
                    </div>
                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: `${w.color}22`, border: `2px solid ${w.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: w.color, fontWeight: 700 }}>{w.week}</div>
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 2, marginBottom: 8 }}>TOPICS THIS WEEK</div>
                    {w.topics.map(tp => {
                      const mt = topics.find(t => t.topic === tp);
                      return (
                        <div key={tp} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid #1a2d42" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#c0d4e8" }}>
                            <span style={{ color: w.color, fontSize: 10 }}>▸</span>{tp}
                          </div>
                          {mt && <button onClick={() => setQuizTopic(mt)} style={{ padding: "2px 10px", borderRadius: 5, border: `1px solid ${w.color}44`, background: "transparent", color: w.color, cursor: "pointer", fontFamily: "inherit", fontSize: 10, fontWeight: 700 }}>Quiz</button>}
                        </div>
                      );
                    })}
                    <div style={{ marginTop: 12, padding: 11, borderRadius: 6, background: `${w.color}11`, border: `1px solid ${w.color}33` }}>
                      <div style={{ fontSize: 10, color: w.color, letterSpacing: 2, marginBottom: 4 }}>MILESTONE</div>
                      <div style={{ fontSize: 11, color: "#8aa8c0", lineHeight: 1.65 }}>{w.milestone}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COMPANIES */}
        {activeTab === "companies" && (
          <div>
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 3, marginBottom: 4 }}>COMPANY INTEL</div>
              <h2 style={{ margin: 0, fontSize: 18, color: "#fff" }}>Comparative Aptitude Report — 2026</h2>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
              {COMPANIES.map(co => (
                <button key={co.name} onClick={() => setSelectedCompany(co)} style={{ padding: "7px 20px", borderRadius: 6, border: "1px solid", background: selectedCompany.name === co.name ? co.color : "transparent", borderColor: selectedCompany.name === co.name ? co.color : "#1a3a5c", color: selectedCompany.name === co.name ? "#fff" : "#4a7a9b", cursor: "pointer", fontSize: 13, fontFamily: "inherit", fontWeight: 700 }}>{co.name}</button>
              ))}
            </div>
            {(() => {
              const co = selectedCompany;
              return (
                <div>
                  <div style={{ padding: "18px 22px", borderRadius: 10, marginBottom: 14, background: `linear-gradient(135deg,${co.color}22,${co.accent}11)`, border: `1px solid ${co.color}55` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                      <div>
                        <div style={{ fontSize: 22, fontWeight: 700, color: co.accent }}>{co.name}</div>
                        <div style={{ fontSize: 12, color: "#8aa8c0", marginTop: 4 }}>{co.pattern}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 10, color: "#4a7a9b" }}>DIFFICULTY</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: co.accent }}>{co.difficulty}</div>
                        <div style={{ fontSize: 11, color: "#4a7a9b", marginTop: 2 }}>{co.timePerQ}</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    <div style={{ padding: "16px 18px", borderRadius: 10, background: "#0a1628", border: "1px solid #1a3a5c" }}>
                      <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 2, marginBottom: 12 }}>SECTION WEIGHTAGE</div>
                      {Object.entries(co.sections).map(([sec, p]) => {
                        const sc = { Quantitative: "#00b4d8", Logical: "#ffd32a", Verbal: "#a100ff" };
                        return (
                          <div key={sec} style={{ marginBottom: 10 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                              <span style={{ fontSize: 12, color: "#c0d4e8" }}>{sec}</span>
                              <span style={{ fontSize: 12, fontWeight: 700, color: sc[sec] }}>{p}%</span>
                            </div>
                            <div style={{ height: 5, background: "#1a2d42", borderRadius: 3, overflow: "hidden" }}>
                              <div style={{ width: `${p}%`, height: "100%", background: sc[sec] }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ padding: "16px 18px", borderRadius: 10, background: "#0a1628", border: `1px solid ${co.color}44` }}>
                      <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 2, marginBottom: 10 }}>STRATEGY</div>
                      <div style={{ fontSize: 12, color: "#8aa8c0", lineHeight: 1.8 }}>{co.tips}</div>
                    </div>
                  </div>
                  <div style={{ padding: "16px 18px", borderRadius: 10, background: "#0a1628", border: `1px solid ${co.accent}44` }}>
                    <div style={{ fontSize: 10, color: co.accent, letterSpacing: 2, marginBottom: 12 }}>MUST-PASS TOPICS FOR {co.name}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 9 }}>
                      {co.mustPass.map((tp, i) => {
                        const mt = topics.find(t => t.topic === tp || t.topic.includes(tp.split(" ")[0]));
                        const done = mt?.status || false;
                        return (
                          <div key={tp} style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 12px", borderRadius: 6, background: done ? "rgba(0,196,180,0.08)" : `${co.color}11`, border: `1px solid ${done ? "#00c4b4" : co.color}44` }}>
                            <div style={{ width: 21, height: 21, borderRadius: "50%", background: done ? "#00c4b4" : `${co.accent}22`, border: `2px solid ${done ? "#00c4b4" : co.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: done ? "#070d1a" : co.accent, fontWeight: 700, flexShrink: 0 }}>{done ? "✓" : i + 1}</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 12, fontWeight: 600, color: done ? "#00c4b4" : "#e0e8f0" }}>{tp}</div>
                              {done && <div style={{ fontSize: 10, color: "#00c4b4" }}>Completed</div>}
                            </div>
                            {mt && <button onClick={() => setQuizTopic(mt)} style={{ padding: "3px 10px", borderRadius: 5, border: `1px solid ${co.accent}44`, background: "transparent", color: co.accent, cursor: "pointer", fontFamily: "inherit", fontSize: 10, fontWeight: 700 }}>Quiz</button>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div style={{ marginTop: 18, padding: "16px 18px", borderRadius: 10, background: "#0a1628", border: "1px solid #1a3a5c", overflowX: "auto" }}>
                    <div style={{ fontSize: 10, color: "#4a7a9b", letterSpacing: 2, marginBottom: 12 }}>ALL COMPANIES COMPARISON</div>
                    <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 550 }}>
                      <thead>
                        <tr style={{ fontSize: 10, color: "#4a7a9b", textTransform: "uppercase" }}>
                          {["Company","Quant","Logical","Verbal","Difficulty"].map(h => <th key={h} style={{ padding: "7px 10px", textAlign: h === "Company" ? "left" : "center" }}>{h}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {COMPANIES.map((c, i) => (
                          <tr key={c.name} style={{ borderBottom: "1px solid #1a2d42", background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
                            <td style={{ padding: "9px 10px" }}><span style={{ fontSize: 13, fontWeight: 700, color: c.accent }}>{c.name}</span></td>
                            <td style={{ padding: "9px 10px", textAlign: "center", fontSize: 12, color: "#00b4d8" }}>{c.sections.Quantitative}%</td>
                            <td style={{ padding: "9px 10px", textAlign: "center", fontSize: 12, color: "#ffd32a" }}>{c.sections.Logical}%</td>
                            <td style={{ padding: "9px 10px", textAlign: "center", fontSize: 12, color: "#a100ff" }}>{c.sections.Verbal}%</td>
                            <td style={{ padding: "9px 10px", textAlign: "center" }}>
                              <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: c.difficulty.includes("Hard") ? "#ff6b6b22" : c.difficulty.includes("Easy") ? "#00c4b422" : "#ffd32a22", color: c.difficulty.includes("Hard") ? "#ff6b6b" : c.difficulty.includes("Easy") ? "#00c4b4" : "#ffd32a", fontWeight: 700 }}>{c.difficulty}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      <div style={{ padding: "10px 28px", borderTop: "1px solid #1a3a5c", fontSize: 10, color: "#1a3a5c", textAlign: "center", letterSpacing: 2 }}>
        APTITUDE COMMAND CENTER · 2026 BATCH · AI-POWERED MCQ ENGINE
      </div>
    </div>
  );
}
