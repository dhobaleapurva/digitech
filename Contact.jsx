import { useState } from 'react';
import Field from '../components/Field';
import { config } from '../config';

export default function Contact() {
  const [form, setForm] = useState({ name: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const bind = (k) => ({ value: form[k], error: errors[k], onChange: (e) => { setForm({ ...form, [k]: e.target.value }); setStatus(''); } });
  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = 'Enter your name.';
    if (form.message.trim().length < 10) found.message = 'Tell us a little more (at least 10 characters).';
    setErrors(found);
    if (Object.keys(found).length) return;
    const text = `${form.message.trim()}\n\n${form.name.trim()}`;
    if (config.email) { window.location.href = `mailto:${config.email}?subject=Enquiry&body=${encodeURIComponent(text)}`; return; }
    try { await navigator.clipboard.writeText(text); setStatus('Message copied. Our email address is not set up yet, so nothing has been sent.'); }
    catch { setStatus('Our email address is not set up yet, so nothing has been sent.'); }
  };
  return (
    <div className="container section">
      <h1>Contact us</h1>
      <div className="split">
        <form className="card stack" onSubmit={submit} noValidate>
          <h2 className="h3">Ask about a part or project</h2>
          <Field label="Your name" {...bind('name')} />
          <Field label="Message" as="textarea" rows={5} {...bind('message')} />
          <button className="btn btn-primary">{config.email ? 'Open email' : 'Copy message'}</button>
          <p role="status" className="muted">{status}</p>
        </form>
        <aside className="card summary"><h2 className="h3">Details</h2>
          <p><b>Location</b><br />{config.address && <>{config.address}<br /></>}{config.city}, {config.region}</p>
          <p><b>Phone</b><br />{config.phone || 'To be added'}</p>
          <p><b>Email</b><br />{config.email || 'To be added'}</p>
          <p><b>Hours</b><br />{config.hours || 'To be added'}</p>
        </aside>
      </div>
    </div>
  );
}
