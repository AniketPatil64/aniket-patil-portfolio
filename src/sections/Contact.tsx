import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { CheckCircle2, Copy, Code2, ExternalLink, LoaderCircle, MapPin, Send } from 'lucide-react'

interface FormState { name: string; email: string; subject: string; message: string }

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [toast, setToast] = useState('')

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText('mraniketpatil64@gmail.com')
    setToast('Email copied')
    window.setTimeout(() => setToast(''), 2200)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.subject || form.message.length < 10) {
      setStatus('error')
      setToast('Please complete all fields with a valid email.')
      return
    }
    setStatus('loading')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY, ...form }),
      })
      if (!response.ok) throw new Error('Unable to send message')
      setStatus('success')
      setToast('Message sent successfully.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
      setToast('Message could not be sent. Please try again.')
    }
  }

  return (
    <section id="contact" className="section-shell">
      <div className="section-heading"><div><p className="eyebrow">Contact</p><h2>Let's build something valuable.</h2></div></div>
      <div className="mt-8 grid gap-4 lg:grid-cols-[.65fr_1.35fr]">
        <aside className="card">
          <p className="text-lg font-semibold">Quick contact</p>
          <button type="button" onClick={copyEmail} className="mt-5 flex w-full items-center justify-between rounded-xl border border-[var(--border)] p-4 text-left">
            <span><span className="block text-xs text-muted">Email</span><span className="mt-1 block text-sm">mraniketpatil64@gmail.com</span></span>
            <Copy size={16} className="text-cyan-400" />
          </button>
          <div className="mt-4 flex items-center gap-3 text-sm text-muted"><MapPin size={17} className="text-cyan-400" /> Pune, India</div>
          <div className="mt-6 flex gap-3">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="social-button"><ExternalLink size={18} /> LinkedIn</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="social-button"><Code2 size={18} /> GitHub</a>
          </div>
        </aside>
        <form onSubmit={submit} className="card">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field">Name<input name="name" value={form.name} onChange={update} placeholder="Your name" /></label>
            <label className="field">Email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com" /></label>
          </div>
          <label className="field mt-4">Subject<input name="subject" value={form.subject} onChange={update} placeholder="Role, project, or opportunity" /></label>
          <label className="field mt-4">Message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me about your team and the problem to solve..." rows={5} /></label>
          <button type="submit" disabled={status === 'loading'} className="primary-button mt-5 w-full justify-center">
            {status === 'loading' ? <><LoaderCircle className="animate-spin" size={17} /> Sending...</> : <><Send size={17} /> Send message</>}
          </button>
        </form>
      </div>
      {toast && <div className={status === 'error' ? 'toast error' : 'toast'}>{status === 'success' && <CheckCircle2 size={17} />}{toast}</div>}
    </section>
  )
}
