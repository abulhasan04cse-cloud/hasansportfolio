import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { profile } from '../data'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Job opportunity', message: '' })
  const [sent, setSent] = useState(false)
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  function submit(event) {
    event.preventDefault()
    const subject = encodeURIComponent(`${form.topic} — message from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\n\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>YOUR NAME<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required /></label>
        <label>EMAIL ADDRESS<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
      </div>
      <label>WHAT'S THIS ABOUT?
        <select name="topic" value={form.topic} onChange={update}>
          <option>Job opportunity</option><option>Freelance project</option><option>Collaboration</option><option>Just saying hello</option>
        </select>
      </label>
      <label>MESSAGE<textarea name="message" value={form.message} onChange={update} placeholder="Tell me a little about it..." rows="4" required /></label>
      <div className="form-bottom">
        <p>Clicking submit opens your email app with the message prepared.</p>
        <button type="submit">SEND MESSAGE <ArrowUpRight size={16}/></button>
      </div>
      {sent && <p className="form-feedback"><CheckCircle2 size={16}/> Your email app should open with the message. If it doesn't, email me directly.</p>}
    </form>
  )
}
