import React, { useState } from 'react';
import { 
  MessageSquareCode, 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  Trash2, 
  Copy, 
  Check, 
  Zap 
} from 'lucide-react';
import { QUICK_PROMPTS, INITIAL_CHAT_MESSAGES, KNOWLEDGE_BASE_RESPONSES } from '../data/coachPrompts';

export default function CareerCoach() {
  const [messages, setMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputPrompt;
    if (!query.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      timestamp: 'Just now',
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setIsTyping(true);

    const conversation = [...messages, userMsg]
      .slice(-20)
      .map(message => ({
        role: message.sender === 'user' ? 'user' : 'assistant',
        content: message.text
      }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Chat service returned status ${response.status}`);
      }

      setMessages(prev => [...prev, {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        timestamp: 'Just now',
        text: data.reply
      }]);
    } catch (error) {
      const matchedFallback = generateCoachResponse(query);
      setMessages(prev => [...prev, {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        timestamp: 'Just now',
        text: `AI connection issue: ${error.message}\n\nTemporary answer:\n${matchedFallback}`
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const generateCoachResponse = (query) => {
    const lower = query.toLowerCase();

    if (/(dotnet|\.net|c\s*#|asp\.net|azure)/i.test(lower)) {
      return `The .NET ecosystem has strong future scope, especially for enterprise software, cloud, and web development.

**Recommended .NET roadmap:**
1. Learn C#, OOP, LINQ, collections, async/await, and Entity Framework Core.
2. Build REST APIs with ASP.NET Core and use SQL Server or PostgreSQL.
3. Learn authentication, JWT, dependency injection, logging, Swagger, and unit testing.
4. Add Docker, GitHub Actions, Azure App Service/Azure Functions, and basic Azure fundamentals.
5. Build two strong projects: a deployed ASP.NET Core API and a full-stack app with React or Blazor.

Good roles include .NET Developer, ASP.NET Core Developer, Backend Engineer, Azure Developer, and Cloud Engineer. Combine .NET with DSA and SQL to improve placement opportunities.`;
    }

    if (/\b(sql|database|mysql|postgres|mongodb|data engineer)\b/.test(lower)) {
      return `A practical SQL and database roadmap:

• Learn SELECT, WHERE, joins, grouping, subqueries, indexes, constraints, and transactions.
• Practice window functions, CTEs, query optimization, normalization, and execution plans.
• For backend roles, connect SQL to ASP.NET Core, Node.js, Java, or Python using an ORM and parameterized queries.
• For data roles, add data modeling, ETL, pandas, Power BI, and one real data project.

A strong 30-day plan: 10 days of SQL basics, 10 days of query problems, and 10 days building and deploying a database-backed project.`;
    }

    if (/\b(dsa|data structure|algorithm|leetcode|coding problem|competitive programming)\b/.test(lower)) {
      return `Use a focused DSA plan rather than solving random problems:

1. Weeks 1–2: Arrays, strings, hash maps, recursion, and two pointers.
2. Weeks 3–4: Linked lists, stacks, queues, binary search, and sorting.
3. Weeks 5–6: Trees, graphs, and dynamic programming basics.
4. For every problem, explain the approach, time complexity, space complexity, edge cases, and an optimized alternative.

Target 2–3 medium problems per day and revisit mistakes after 3 and 7 days. Record the pattern you used instead of memorizing the full code.`;
    }

    if (/\b(resume|cv|ats|profile|project description)\b/.test(lower)) {
      return `For a stronger resume:

• Use one page for a fresher and keep a simple, ATS-readable layout.
• Put your strongest role-related projects and internships near the top.
• Use the “Action + technology/task + measurable result” formula.
• Example: “Built a React dashboard using REST APIs, reducing report preparation time by 40% for 200+ users.”
• Include live project links, GitHub, LinkedIn, relevant skills, and education.
• Avoid graphics, multiple columns, unexplained acronyms, and vague phrases such as “worked on a project”.`;
    }

    if (/\b(hr|behavioral|tell me about yourself|strength|weakness|why should|hire you)\b/.test(lower)) {
      return `Use this structured answer framework:

• **Tell me about yourself:** Present → past → future. Introduce your degree, strongest project or internship, and the role you want.
• **Strength:** Give a job-related strength and a real example.
• **Weakness:** Give a genuine but improvable weakness and explain the specific action you are taking.
• **Why this role:** Connect the company's work with 2–3 skills you can contribute.
• For experience questions, use STAR: Situation, Task, Action, Result. Keep behavioral answers under two minutes.`;
    }

    if (/\b(java|python|javascript|react|node|spring|mern|backend|frontend|full stack|developer|coding language|programming)\b/.test(lower)) {
      return `Here is a practical roadmap for that technology goal:

• Web/startup roles: HTML, CSS, JavaScript/TypeScript, React, REST APIs, Git, and one backend technology.
• Enterprise/backend roles: Core Java or C#, SQL, Spring Boot or ASP.NET Core, DSA, and microservices basics.
• Python/data roles: Python, SQL, statistics, pandas, NumPy, and a project using real data.
• Build three depth-first projects: a full-stack application, an API or data system, and a deployed project with tests and documentation.

Do not learn several stacks at once. Choose one primary stack and build two polished projects with complete README files and a live deployment.`;
    }

    if (/\b(internship|job|placement|campus|hiring|company|apply|application)\b/.test(lower)) {
      return `Here is a practical application plan:

1. Shortlist 15–20 roles that match at least 60–70% of the requirements.
2. Tailor your resume headline and keywords to each role.
3. Apply through the official application link and follow up professionally.
4. Prepare a 60-second introduction and a one-minute explanation of your strongest project.
5. Track the company, role, application date, status, and next interview round.

Before the interview, prepare one question about the team's work or the role's expected outcomes.`;
    }

    if (/\b(hello|hi|hey|help|career|goal|motivation)\b/.test(lower)) {
      return `I can help with career planning, interviews, resumes, salaries, DSA, coding-roadmaps, and job applications.

Tell me:
• your degree and current year,
• current skills,
• target role or company,
• and where you want help—learning, projects, interview preparation, resume, or applications.

Example: “I am a 2026 B.Tech student learning Java. Help me prepare for a backend developer internship.”`;
    }

    const shortQuestion = query.length > 180 ? `${query.slice(0, 177)}...` : query;
    return `Regarding “${shortQuestion}”:\n\nStart by identifying three parts—your current level, your target outcome, and the deadline. Then use this process:\n\n1. Learn the smallest set of fundamentals required for the goal.\n2. Build one practical project or complete one set of practice questions.\n3. Review mistakes and record what you learned.\n4. Apply or test your progress within a realistic deadline.\n5. Repeat with feedback until the skill becomes consistent.\n\nFor the most useful advice, include your degree/year, current skills, target role, available time per day, and the specific area you want to improve.`;
  };

  return (
    <div>
      {/* Banner */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.75rem 1.5rem',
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
              background: 'rgba(16, 185, 129, 0.2)', 
              border: '1px solid rgba(16, 185, 129, 0.4)',
              padding: '0.35rem 0.85rem', 
              borderRadius: 'var(--radius-full)', 
              fontSize: '0.8rem', 
              fontWeight: '600',
              color: '#6ee7b7',
              marginBottom: '0.75rem'
            }}
          >
            <Sparkles size={14} />
            <span>24/7 AI Placement & Interview Coach</span>
          </div>

          <h1 style={{ fontSize: '1.8rem', color: '#ffffff', marginBottom: '0.35rem', fontWeight: 800 }}>
            Interactive AI Career Assistant
          </h1>
          <p style={{ color: '#a7f3d0', fontSize: '0.95rem' }}>
            Ask anything about interview preparation, salary negotiation strategies, resume formatting, or tech stack career roadmaps.
          </p>
        </div>
      </div>

      {/* Suggested Prompt Chips */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Zap size={15} color="var(--brand-primary)" />
          <span>Recommended Discussion Topics:</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {QUICK_PROMPTS.map(p => (
            <button 
              key={p.id}
              onClick={() => handleSendMessage(p.text)}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-full)',
                padding: '0.4rem 0.85rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: 'var(--shadow-sm)'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--brand-primary)'; e.currentTarget.style.color = 'var(--brand-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              ⚡ {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window Container */}
      <div 
        className="card" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          height: '520px', 
          padding: '0', 
          overflow: 'hidden' 
        }}
      >
        {/* Chat Header */}
        <div 
          style={{ 
            padding: '0.85rem 1.25rem', 
            background: 'var(--bg-tertiary)', 
            borderBottom: '1px solid var(--border-light)', 
            display: 'flex', 
            justify: 'space-between', 
            alignItems: 'center' 
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ background: 'var(--brand-primary)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <Bot size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>Opportune AI Coach</div>
              <div style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }}></span>
                Online & Ready
              </div>
            </div>
          </div>

          <button 
            onClick={() => setMessages(INITIAL_CHAT_MESSAGES)}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem' }}
            title="Clear Conversation"
          >
            <Trash2 size={15} />
            <span>Reset Chat</span>
          </button>
        </div>

        {/* Message Log */}
        <div 
          style={{ 
            flex: 1, 
            padding: '1.25rem', 
            overflowY: 'auto', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1rem',
            background: 'var(--bg-secondary)' 
          }}
        >
          {messages.map(msg => (
            <div 
              key={msg.id} 
              style={{
                display: 'flex',
                gap: '0.75rem',
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%'
              }}
            >
              {msg.sender === 'ai' && (
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--brand-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                  <Bot size={16} />
                </div>
              )}

              <div 
                style={{
                  background: msg.sender === 'user' ? 'var(--brand-primary)' : 'var(--bg-tertiary)',
                  color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                  padding: '0.85rem 1.1rem',
                  borderRadius: msg.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                  fontSize: '0.9rem',
                  lineHeight: '1.6',
                  whiteSpace: 'pre-wrap',
                  position: 'relative',
                  border: msg.sender === 'ai' ? '1px solid var(--border-light)' : 'none'
                }}
              >
                {msg.text}

                {msg.sender === 'ai' && (
                  <button 
                    onClick={() => handleCopy(msg.id, msg.text)}
                    style={{
                      position: 'absolute',
                      bottom: '0.4rem',
                      right: '0.5rem',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer'
                    }}
                    title="Copy text"
                  >
                    {copiedId === msg.id ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  </button>
                )}
              </div>

              {msg.sender === 'user' && (
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--border-subtle)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                  <User size={16} />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>
              <Bot size={16} color="var(--brand-primary)" />
              <span>AI Coach is typing advice...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div style={{ padding: '0.85rem 1rem', background: 'var(--bg-tertiary)', borderTop: '1px solid var(--border-light)' }}>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            style={{ display: 'flex', gap: '0.5rem' }}
          >
            <input 
              type="text"
              className="input-field"
              style={{ paddingLeft: '1rem' }}
              placeholder="Ask a question about interviews, salary, resume or roadmaps..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
            />
            <button type="submit" className="btn-post-job">
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
