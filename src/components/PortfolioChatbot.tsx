import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { projects, skillGroups } from '../data/portfolioData'

interface ChatMessage {
  id: number
  sender: 'assistant' | 'visitor'
  text: string
}

const suggestedQuestions = [
  'What does Aniket do?',
  'Tell me about his AI experience',
  'What projects has he worked on?',
  'How can I contact him?',
]

function answerPortfolioQuestion(question: string): string {
  const text = question.toLowerCase()

  if (/\b(hi|hello|hey|good morning|good afternoon)\b/.test(text)) {
    return 'Hi! I can help with Aniket’s experience, skills, AI work, projects, education, and contact details. What would you like to know?'
  }

  if (/\b(contact|email|hire|reach|linkedin|github|location|where)\b/.test(text)) {
    return 'You can reach Aniket at mraniketpatil64@gmail.com. He is based in Pune, India. Use the Contact section to send a message.'
  }

  if (/\b(education|degree|college|study|studied|cgpa|course)\b/.test(text)) {
    return 'Aniket has a B.Tech in Electrical Engineering from Sharad Institute of Technology (2018–2022, CGPA 8.69). He is also taking a Java Full Stack Course with AI at SevenMentor, Pune (Apr 2026–Present).'
  }

  if (/\b(award|awards|recognition|employee of the month)\b/.test(text)) {
    return 'Aniket received the Incredible Employee of the Month award in May 2024 and the Team Award – League of Superhero (Jul–Nov 2025) for frontend delivery aligned with client requirements.'
  }

  if (/\b(ai|llm|rag|prompt|prompting|artificial intelligence)\b/.test(text)) {
    const aiProject = projects.find((project) => project.architecture)
    if (!aiProject) {
      return 'Aniket’s portfolio lists experience with LLM API integration, prompt engineering, and RAG.'
    }
    return `Aniket has worked on AI-assisted product discovery for an e-commerce marketplace. The project uses ${aiProject.stack.filter((item) => /llm|prompt|rag/i.test(item)).join(', ')} alongside React.js and TypeScript. Its reported impact is ${aiProject.impact}.`
  }

  if (/\b(project|projects|portfolio|marketplace|e-commerce|mobile|wordpress|mds)\b/.test(text)) {
    return projects
      .map((project) => `${project.title}: ${project.description} Impact: ${project.impact}.`)
      .join('\n\n')
  }

  if (/\b(skill|skills|stack|technology|technologies|tech|react|typescript|redux|testing|performance)\b/.test(text)) {
    return skillGroups
      .map((group) => `${group.title}: ${group.skills.join(', ')}`)
      .join('\n')
  }

  if (/\b(experience|experince|expeience|career|work|worked|role|company|job|developer|years?|tenure)\b/.test(text)) {
    return 'Aniket has 3+ years of frontend experience and has worked as a Software Developer – I (Frontend) at Reveation Labs since May 2023. His work includes React applications serving 10,000+ active users, a reusable component library that saved 20% build effort, and frontend performance improvements of 30–35%.'
  }

  if (/\b(resume|cv)\b/.test(text)) {
    return 'You can download Aniket’s resume using the Resume button in the navigation or here: /resume/Aniket_Patil_Resume.pdf'
  }

  if (/\b(name|about|who is|who's|background)\b/.test(text)) {
    return 'Aniket Patil is a frontend developer focused on React.js and TypeScript, with experience building responsive web and mobile interfaces and integrating AI features using LLMs, prompt engineering, and RAG.'
  }

  return 'I can answer questions using the information on this portfolio: Aniket’s experience, skills, AI work, projects, education, awards, and contact details. Try asking about one of those topics, or use the Contact section for anything else.'
}

export function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      sender: 'assistant',
      text: 'Hi, I can help you learn about Aniket’s experience, projects, and skills. What would you like to know?',
    },
  ])
  const nextId = useRef(1)
  const transcriptEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [isOpen, messages])

  useEffect(() => {
    if (!isOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const sendMessage = (value: string) => {
    const text = value.trim()
    if (!text) return

    const visitorMessage: ChatMessage = { id: nextId.current++, sender: 'visitor', text }
    const assistantMessage: ChatMessage = {
      id: nextId.current++,
      sender: 'assistant',
      text: answerPortfolioQuestion(text),
    }
    setMessages((current) => [
      ...current,
      visitorMessage,
      assistantMessage,
    ])
    setDraft('')
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendMessage(draft)
  }

  return (
    <div className="portfolio-chat">
      {isOpen && (
        <section
          className="chat-window"
          role="dialog"
          aria-labelledby="portfolio-chat-title"
          aria-describedby="portfolio-chat-description"
        >
          <header className="chat-header">
            <div>
              <h2 id="portfolio-chat-title" className="text-sm font-semibold text-foreground">
                Ask about Aniket
              </h2>
              <p id="portfolio-chat-description" className="mt-1 text-xs text-muted">
                Answers based on portfolio information
              </p>
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              <X size={17} />
            </button>
          </header>

          <div className="chat-transcript" aria-live="polite" aria-relevant="additions">
            {messages.map((message) => (
              <p
                key={message.id}
                className={`chat-bubble ${message.sender === 'visitor' ? 'chat-bubble-visitor' : 'chat-bubble-assistant'}`}
              >
                {message.text}
              </p>
            ))}
            {messages.length === 1 && (
              <div className="chat-suggestions" aria-label="Suggested questions">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="chat-suggestion"
                    onClick={() => sendMessage(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
            <div ref={transcriptEndRef} />
          </div>

          <form className="chat-composer" onSubmit={submit}>
            <label className="sr-only" htmlFor="portfolio-chat-input">Ask a question</label>
            <input
              id="portfolio-chat-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about experience, projects..."
              autoComplete="off"
            />
            <button type="submit" className="chat-send" aria-label="Send message" disabled={!draft.trim()}>
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chat-launcher"
        aria-label={isOpen ? 'Close portfolio chat' : 'Ask about Aniket'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={19} /> : <MessageCircle size={19} />}
        <span>{isOpen ? 'Close chat' : 'Ask about me'}</span>
      </button>
    </div>
  )
}
