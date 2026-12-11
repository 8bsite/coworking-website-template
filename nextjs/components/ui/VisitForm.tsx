'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We will write within a day to fix a time.';
const MISSING = 'Please add your name and a valid email.';

/** The tour request form. It only checks the fields and shows a line: nothing is sent anywhere yet. */
export default function VisitForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement | null;
    const email = form.elements.namedItem('email') as HTMLInputElement | null;
    const ok = Boolean(name?.value.trim()) && /.+@.+\..+/.test(email?.value ?? '');
    setStatus(ok ? SENT : MISSING);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="visit__form" action="#" method="post" noValidate onSubmit={submit}>
      <label className="m-text-4">Name<input className="m-field" type="text" name="name" autoComplete="name" required /></label>
      {" "}
      <label className="m-text-4">Email<input className="m-field" type="email" name="email" autoComplete="email" required /></label>
      {" "}
      <label className="m-text-4">Preferred day<select className="m-field" name="day"><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option></select></label>
      {" "}
      <label className="m-text-4">Company or project<input className="m-field" type="text" name="project" autoComplete="organization" /></label>
      {" "}
      <fieldset className="visit__levels">
        <legend className="m-text-4">Start the tour at</legend>
        {" "}
        <label className="m-text"><input type="radio" name="level" defaultValue="shallow" defaultChecked />Shallow</label>
        {" "}
        <label className="m-text"><input type="radio" name="level" defaultValue="flow" />Flow</label>
        {" "}
        <label className="m-text"><input type="radio" name="level" defaultValue="deep" />Deep</label>
      </fieldset>
      <div className="visit__submit">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request a tour</span>
        </button>
        {" "}
        <p className="m-text visit__status" role="status" aria-live="polite" data-sent={SENT} data-missing={MISSING}>{status}</p>
      </div>
    </form>
  );
}
