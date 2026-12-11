import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Code2, 
  Network, 
  Database, 
  Users, 
  Building2, 
  CheckCircle2, 
  ExternalLink, 
  BookOpen, 
  Sparkles,
  ChevronDown,
  ChevronUp,
  Timer,
  Mic,
  Briefcase,
  RotateCcw,
  ArrowRight,
  Award
} from 'lucide-react';
import { PREP_CATEGORIES } from '../data/prepData';

const MOCK_INTERVIEW_QUESTIONS = {
  technical: [
    "Explain an array data structure and solve a problem using two pointers.",
    "What is the difference between a stack and a queue? Give practical examples.",
    "Explain REST APIs and how authentication works.",
    "How would you identify and improve a slow-performing database query?",
    "Describe a technical project and explain your implementation decisions."
  ],
  behavioral: [
    "Tell me about a time you handled a difficult team situation.",
    "Describe a project where you had to meet a difficult deadline.",
    "Give an example of a mistake you made and what you learned.",
    "Tell me about a time you showed ownership beyond your assigned work.",
    "Describe a situation where you influenced others without formal authority."
  ],
  hr: [
    "Tell me about yourself.",
    "Why should we hire you for this role?",
    "What are your greatest strengths and areas for improvement?",
    "Where do you see yourself in the next three years?",
    "Why are you interested in our company?"
  ]
};

export default function Preparation({ onOpenMockInterview }) {
  const [selectedCatId, setSelectedCatId] = useState('dsa');
  const [completedTopicIds, setCompletedTopicIds] = useState([]);
  const [expandedTopicId, setExpandedTopicId] = useState('dsa-1');

  const [mockMode, setMockMode] = useState('technical');
  const [mockRole, setMockRole] = useState('Software Engineer');
  const [mockStarted, setMockStarted] = useState(false);
  const [mockQuestionIndex, setMockQuestionIndex] = useState(0);
  const [mockAnswer, setMockAnswer] = useState('');
  const [mockElapsed, setMockElapsed] = useState(0);
  const [mockFeedback, setMockFeedback] = useState(null);

  const [prepView, setPrepView] = useState('curriculum');

  const activeCategory = PREP_CATEGORIES.find(c => c.id === selectedCatId) || PREP_CATEGORIES[0];

  useEffect(() => {
    if (!mockStarted) return undefined;
    const timer = window.setInterval(() => setMockElapsed(prev => prev + 1), 1000);
    return () => window.clearInterval(timer);
  }, [mockStarted]);

  const currentMockQuestions = MOCK_INTERVIEW_QUESTIONS[mockMode];

  const formatMockTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${minutes}:${String(remaining).padStart(2, '0')}`;
  };

  const startMockInterview = () => {
    setMockStarted(true);
    setMockQuestionIndex(0);
    setMockAnswer('');
    setMockFeedback(null);
    setMockElapsed(0);
  };

  const evaluateMockAnswer = () => {
    const wordCount = mockAnswer.trim().split(/\s+/).filter(Boolean).length;
    let score = 45;
    if (wordCount >= 50) score += 20;
    if (wordCount >= 100) score += 10;
    if (/\b(example|result|impact|situation|task|action|team|challenge|project)\b/i.test(mockAnswer)) score += 10;
    if (mockMode === 'technical' && /\b(approach|complexity|time|space|edge|algorithm|data)\b/i.test(mockAnswer)) score += 10;
    if (mockMode === 'hr' && /\b(goal|company|value|team|learn|role)\b/i.test(mockAnswer)) score += 10;
    score = Math.min(score, 95);

    setMockFeedback({
      score,
      wordCount,
      message: score >= 80
        ? 'Strong answer: structured, relevant, and detailed.'
        : score >= 65
          ? 'Good foundation. Add a clearer result and more specific evidence.'
          : 'Add structure, specific details, and a measurable outcome.'
    });
  };

  const nextMockQuestion = () => {
    setMockQuestionIndex(prev => (prev + 1) % currentMockQuestions.length);
    setMockAnswer('');
    setMockFeedback(null);
  };

  const resetMockInterview = () => {
    setMockStarted(false);
    setMockQuestionIndex(0);
    setMockAnswer('');
    setMockFeedback(null);
    setMockElapsed(0);
  };

  const toggleTopicComplete = (id) => {
    setCompletedTopicIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Code2': return <Code2 size={20} />;
      case 'Network': return <Network size={20} />;
      case 'Database': return <Database size={20} />;
      case 'Users': return <Users size={20} />;
      case 'Building2': return <Building2 size={20} />;
      default: return <BookOpen size={20} />;
    }
  };

  return (
    <div>
      {/* Banner */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #4c1d95 0%, #5b21b6 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem 1.5rem',
          color: 'white',
          marginBottom: '1.5rem',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div style={{ maxWidth: '750px' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'rgba(196, 181, 253, 0.2)', 
              border: '1px solid rgba(196, 181, 253, 0.4)',
              padding: '0.35rem 0.85rem', 
              borderRadius: 'var(--radius-full)', 
              fontSize: '0.8rem', 
              fontWeight: '600',
              color: '#ddd6fe',
              marginBottom: '0.75rem'
            }}
          >
            <Sparkles size={14} />
            <span>Structured Interview & Placement Curriculum</span>
          </div>

          <h1 style={{ fontSize: '1.9rem', color: '#ffffff', marginBottom: '0.35rem', fontWeight: 800 }}>
            Placement Preparation & Cheat Sheets
          </h1>
          <p style={{ color: '#c4b5fd', fontSize: '0.95rem' }}>
            Master DSA patterns, System Design architecture, Core CS fundamentals (OS, DBMS, Networks), and company-specific coding rounds.
          </p>
        </div>
      </div>

      {/* Category Selection Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
        {PREP_CATEGORIES.map(cat => {
          const isActive = cat.id === selectedCatId;
          return (
            <button
              key={cat.id}
              onClick={() => { setSelectedCatId(cat.id); setPrepView('curriculum'); }}
              className="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1.1rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                background: isActive ? 'var(--brand-primary)' : 'var(--bg-card)',
                color: isActive ? 'white' : 'var(--text-primary)',
                borderColor: isActive ? 'var(--brand-primary)' : 'var(--border-light)'
              }}
            >
              {getIcon(cat.icon)}
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{cat.title}</span>
            </button>
          );
        })}

        <button
          onClick={() => onOpenMockInterview ? onOpenMockInterview() : setPrepView('mock')}
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.75rem 1.1rem',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            background: prepView === 'mock' ? '#7c3aed' : 'var(--bg-card)',
            color: prepView === 'mock' ? 'white' : 'var(--text-primary)',
            borderColor: prepView === 'mock' ? '#7c3aed' : 'var(--border-light)'
          }}
        >
          <Mic size={20} />
          <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Mock Interviews</span>
        </button>
      </div>

      {prepView === 'curriculum' && (
        <>
          {/* Main Content Category Card */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{activeCategory.title}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{activeCategory.description}</p>
              </div>

              {/* Category Progress Bar */}
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                  Progress: {completedTopicIds.filter(id => activeCategory.topics.some(t => t.id === id)).length} / {activeCategory.topics.length} Completed
                </span>
              </div>
            </div>

            {/* Topics Accordion List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {activeCategory.topics.map(topic => {
                const isCompleted = completedTopicIds.includes(topic.id);
                const isExpanded = expandedTopicId === topic.id;

                return (
                  <div 
                    key={topic.id}
                    style={{
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      background: isCompleted ? 'var(--accent-success-bg)' : 'var(--bg-secondary)',
                      overflow: 'hidden',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {/* Topic Header Row */}
                    <div 
                      style={{
                        padding: '1rem 1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        userSelect: 'none'
                      }}
                      onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleTopicComplete(topic.id); }}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: isCompleted ? '#10b981' : 'var(--border-subtle)'
                          }}
                          title={isCompleted ? "Mark Incomplete" : "Mark Complete"}
                        >
                          <CheckCircle2 size={24} />
                        </button>

                        <div>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, textDecoration: isCompleted ? 'line-through' : 'none', color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                            {topic.name}
                          </h3>
                          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                            <span className="badge badge-active" style={{ fontSize: '0.7rem' }}>{topic.difficulty}</span>
                            <span className="badge badge-stipend" style={{ fontSize: '0.7rem' }}>{topic.questionsCount} Standard Problems</span>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <a 
                          href={topic.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="btn-auth"
                          style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', textDecoration: 'none' }}
                        >
                          <span>Practice Source</span>
                          <ExternalLink size={14} />
                        </a>

                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>

                    {/* Topic Expanded Details */}
                    {isExpanded && (
                      <div style={{ padding: '1rem 1.25rem 1.25rem 3.5rem', borderTop: '1px solid var(--border-light)', background: 'var(--bg-tertiary)' }}>
                        <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Core Sub-topics & Question Checklist:</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', paddingLeft: '1rem' }}>
                          {topic.resources.map((res, idx) => (
                            <li key={idx} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                              <strong>{res}</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {false && (
        <>
          {/* Mock Interview Section */}
          <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem' }}>Mock Interview Simulator</h2>
            
            {/* Mode and Role Selection */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <select 
                value={mockMode} 
                onChange={(e) => setMockMode(e.target.value)} 
                style={{ 
                  flex: 1, 
                  padding: '0.5rem', 
                  borderRadius: 'var(--radius-md)', 
                  border: '1px solid var(--border-light)',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.875rem',
                  appearance: 'none',
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E")',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 0.7rem center'
                }}
              >
                <option value="technical">Technical Questions</option>
                <option value="behavioral">Behavioral Questions</option>
                <option value="hr">HR Questions</option>
              </select>

              <input 
                type="text" 
                value={mockRole} 
                onChange={(e) => setMockRole(e.target.value)} 
                placeholder="Role (e.g., Software Engineer)"
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            {/* Timer and Start/Reset Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Timer size={20} color="var(--text-muted)" />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                  {mockStarted ? formatMockTime(mockElapsed) : '00:00'}
                </span>
              </div>

              <button
                onClick={mockStarted ? resetMockInterview : startMockInterview}
                className="btn-primary"
                style={{ 
                  padding: '0.5rem 1rem', 
                  borderRadius: 'var(--radius-md)', 
                  fontSize: '0.875rem',
                  flexShrink: 0,
                  width: '120px',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'background 0.3s ease'
                }}
              >
                {mockStarted ? 'Reset Interview' : 'Start Interview'}
                {mockStarted && (
                  <span style={{ 
                    position: 'absolute', 
                    top: '50%', 
                    left: '50%', 
                    width: '200%', 
                    height: '200%', 
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%) scale(0.7)',
                    pointerEvents: 'none',
                    animation: 'pulse 2s infinite'
                  }} />
                )}
              </button>
            </div>

            {/* Question and Answer Input */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ 
                padding: '1rem', 
                borderRadius: 'var(--radius-md)', 
                background: 'var(--bg-tertiary)', 
                border: '1px solid var(--border-light)',
                minHeight: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                {mockStarted ? (
                  <>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                      Question {mockQuestionIndex + 1}:
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                      {currentMockQuestions[mockQuestionIndex]}
                    </p>

                    {/* Answer Evaluation Feedback */}
                    {mockFeedback && (
                      <div style={{ 
                        marginTop: '0.5rem',
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        color: '#10b981',
                        fontSize: '0.875rem',
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        width: 'calc(100% - 2rem)',
                        boxShadow: 'var(--shadow-md)',
                        zIndex: 1
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 600 }}>Feedback:</span>
                          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#10b981' }}>{mockFeedback.score} / 100</span>
                        </div>
                        <div style={{ marginTop: '0.3rem' }}>
                          <p style={{ margin: 0 }}>{mockFeedback.message}</p>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Click "Start Interview" to begin.
                  </span>
                )}
              </div>
            </div>

            {/* Answer Input and Submit Button */}
            {mockStarted && (
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                <textarea
                  value={mockAnswer}
                  onChange={(e) => setMockAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.875rem',
                    resize: 'none',
                    minHeight: '80px',
                    maxHeight: '120px',
                    overflowY: 'auto'
                  }}
                />

                <button
                  onClick={() => { evaluateMockAnswer(); }}
                  className="btn-success"
                  style={{ 
                    padding: '0.75rem 1.25rem', 
                    borderRadius: 'var(--radius-md)', 
                    fontSize: '0.875rem',
                    flexShrink: 0,
                    minWidth: '120px',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'background 0.3s ease'
                  }}
                >
                  Submit Answer
                  <span style={{ 
                    position: 'absolute', 
                    top: '50%', 
                    left: '50%', 
                    width: '200%', 
                    height: '200%', 
                    background: 'rgba(16, 185, 129, 0.2)',
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%) scale(0.7)',
                    pointerEvents: 'none',
                    animation: 'pulse 2s infinite'
                  }} />
                </button>
              </div>
            )}

            {/* Next Question Button */}
            {mockStarted && (
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={nextMockQuestion}
                  className="btn-outline"
                  style={{ 
                    padding: '0.5rem 1rem', 
                    borderRadius: 'var(--radius-md)', 
                    fontSize: '0.875rem',
                    minWidth: '120px',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'background 0.3s ease'
                  }}
                >
                  Next Question
                  <span style={{ 
                    position: 'absolute', 
                    top: '50%', 
                    left: '50%', 
                    width: '200%', 
                    height: '200%', 
                    background: 'rgba(16, 185, 129, 0.1)',
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%) scale(0.7)',
                    pointerEvents: 'none',
                    animation: 'pulse 2s infinite'
                  }} />
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {prepView === 'mock' && (
        <>
          {/* Mock Interview Studio */}
          <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <Mic size={19} color="var(--brand-primary)" />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Mock Interview Studio</h2>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Practice timed interview questions and receive instant answer feedback.</p>
              </div>

              {mockStarted && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="badge badge-verified" style={{ fontSize: '0.78rem' }}><Timer size={14} /> {formatMockTime(mockElapsed)}</span>
                  <button onClick={resetMockInterview} className="btn-auth" style={{ padding: '0.45rem 0.7rem' }}>
                    <RotateCcw size={15} /> Reset
                  </button>
                </div>
              )}
            </div>

            {!mockStarted ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.75rem', alignItems: 'end' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.35rem' }}>Target role</label>
                  <select className="select-field" style={{ width: '100%' }} value={mockRole} onChange={(e) => setMockRole(e.target.value)}>
                    <option>Software Engineer</option>
                    <option>Frontend Developer</option>
                    <option>Backend Developer</option>
                    <option>Data Analyst</option>
                    <option>Product Manager</option>
                    <option>Business Analyst</option>
                    <option>Digital Marketing</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.35rem' }}>Interview type</label>
                  <select className="select-field" style={{ width: '100%' }} value={mockMode} onChange={(e) => setMockMode(e.target.value)}>
                    <option value="technical">Technical / Coding</option>
                    <option value="behavioral">Behavioral (STAR)</option>
                    <option value="hr">HR / Resume</option>
                  </select>
                </div>
                <button onClick={startMockInterview} className="btn-post-job" style={{ justifyContent: 'center', height: '43px' }}>
                  <Mic size={17} /> Start Mock Interview
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-active">Question {mockQuestionIndex + 1} of {currentMockQuestions.length}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}><Briefcase size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} /> {mockRole} • {mockMode}</span>
                </div>

                <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '0.85rem' }}>
                  <h3 style={{ fontSize: '1rem', lineHeight: 1.55 }}>{currentMockQuestions[mockQuestionIndex]}</h3>
                </div>

                <textarea
                  className="input-field"
                  style={{ padding: '0.85rem', minHeight: '150px', resize: 'vertical', lineHeight: 1.6 }}
                  placeholder="Write or structure your answer here. For behavioral questions, use the STAR method: Situation, Task, Action, Result..."
                  value={mockAnswer}
                  onChange={(e) => setMockAnswer(e.target.value)}
                />

                {mockFeedback && (
                  <div style={{ marginTop: '0.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.75rem', alignItems: 'center', border: '1px solid var(--border-light)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', padding: '0.85rem' }}>
                    <div style={{ width: '58px', height: '58px', borderRadius: '50%', background: mockFeedback.score >= 80 ? '#10b981' : '#f59e0b', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <strong style={{ lineHeight: 1 }}>{mockFeedback.score}</strong>
                      <span style={{ fontSize: '0.62rem' }}>/ 100</span>
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 800, marginBottom: '0.2rem' }}><Award size={16} color="var(--brand-primary)" /> Instant Feedback</div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{mockFeedback.message}</p>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{mockFeedback.wordCount} words</span>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', marginTop: '0.85rem', flexWrap: 'wrap' }}>
                  <button onClick={evaluateMockAnswer} disabled={!mockAnswer.trim()} className="btn-auth" style={{ opacity: mockAnswer.trim() ? 1 : 0.55 }}>
                    <Award size={16} /> Evaluate Answer
                  </button>
                  <button onClick={nextMockQuestion} className="btn-post-job">
                    Next Question <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
