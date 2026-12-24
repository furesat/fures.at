import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { getPath } from "../utils/routes";
import { useContent } from "./content";

/**
 * Netlify reads the fields from public/forms.html at deploy time and accepts
 * submissions at that address. Names here and there must stay identical.
 */
const TARGET = "/forms.html";
const RECIPIENT = "furkanyonat@gmail.com";

function NetlifyForm({ name, submit, success, children }: { name: string; submit: string; success: string; children: ReactNode }) {
  const { language, c } = useContent();
  const [state, setState] = useState<"open" | "sending" | "sent" | "failed">("open");

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => body.append(key, String(value)));
    setState("sending");
    const sent = await fetch(TARGET, { method: "POST", body }).then((response) => response.ok, () => false);
    setState(sent ? "sent" : "failed");
  };

  if (state === "sent") {
    return <div className="done" role="status"><h2>{c.form.thanks}</h2><p>{success}</p></div>;
  }

  return (
    <form className="form" name={name} method="POST" action={TARGET} onSubmit={send}>
      <input type="hidden" name="form-name" value={name} />
      <input type="hidden" name="recipient" value={RECIPIENT} />
      <input type="hidden" name="language" value={language} />
      <p className="hidden" aria-hidden="true"><label>Bot <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      {children}
      {state === "failed" && <p className="full failed" role="alert">{c.form.error}</p>}
      <div className="foot-row">
        <button className="button" type="submit" disabled={state === "sending"}>{state === "sending" ? c.form.sending : submit}</button>
        <p>{c.form.privacy} <Link to={getPath(language, "privacy")}>{c.nav.privacy}</Link>.</p>
      </div>
    </form>
  );
}

function Field({ label, name, optional, hint, type = "text", complete, full }: {
  label: string; name: string; optional?: boolean; hint?: string; type?: string; complete?: string; full?: boolean;
}) {
  const { c } = useContent();
  const shared = { name, required: !optional, placeholder: hint, autoComplete: complete };
  return (
    <label className={full ? "full" : undefined}>
      <span>{label}{optional && <small> ({c.form.optional})</small>}</span>
      {type === "area" ? <textarea rows={5} {...shared} /> : <input type={type} {...shared} />}
    </label>
  );
}

function Person() {
  const { c } = useContent();
  return (
    <>
      <Field label={c.form.name} name="name" complete="name" />
      <Field label={c.form.email} name="email" type="email" complete="email" />
      <Field label={c.form.phone} name="phone" type="tel" complete="tel" optional />
      <Field label={c.form.company} name="company" complete="organization" optional />
    </>
  );
}

export function ContactForm() {
  const { c } = useContent();
  return (
    <NetlifyForm name="fures-contact" submit={c.form.submit} success={c.form.success}>
      <Field label={c.form.message} name="message" type="area" hint={c.form.messageHint} full />
      <Person />
      <Field label={c.form.date} name="start-date" hint={c.form.dateHint} optional full />
    </NetlifyForm>
  );
}

export function AppointmentForm() {
  const { c } = useContent();
  return (
    <NetlifyForm name="fures-appointment" submit={c.form.submitAppointment} success={c.form.successAppointment}>
      <Field label={c.form.preferredDate} name="preferred-date" type="date" />
      <Field label={c.form.preferredTime} name="preferred-time" hint={c.form.timeHint} />
      <Person />
      <Field label={c.form.topic} name="message" type="area" optional full />
    </NetlifyForm>
  );
}
