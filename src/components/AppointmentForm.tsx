import { useEffect, useState } from 'react';
import { CalendarDays, CheckCircle2, Loader2 } from 'lucide-react';
import { Reveal } from '../hooks/useReveal';
import { services } from '../data/content';
import { supabase } from '../lib/supabase';

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  message: string;
};

const emptyForm: FormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  preferredDate: '',
  message: '',
};

type Errors = Partial<Record<keyof FormValues, string>>;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  if (!values.email.trim()) {
    errors.email = 'Please provide an email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'That email address does not look right.';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Please provide a phone number.';
  } else if (!/^[+\d][\d\s().-]{6,}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.service) errors.service = 'Please choose a service.';
  if (!values.preferredDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  } else {
    const selected = new Date(`${values.preferredDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) errors.preferredDate = 'Please choose today or a future date.';
  }
  return errors;
}

export default function AppointmentForm({ preselectedService }: { preselectedService: string }) {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setSuccess(false);
    setValues((v) => ({ ...v, service: preselectedService }));
  }, [preselectedService]);

  const set = (field: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`appointment-${firstKey}`)?.focus();
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('appointment_requests').insert({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      service: values.service,
      preferred_date: values.preferredDate,
      message: values.message.trim() || null,
    });
    setSubmitting(false);

    if (error) {
      setServerError(
        'We could not send your request just now. Please try again in a moment, or reach us by phone.'
      );
      return;
    }

    setSuccess(true);
    setValues(emptyForm);
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <section id="appointment" className="bg-ivory-100 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-5 lg:gap-20 lg:px-12">
        <Reveal className="lg:col-span-2">
          <p className="eyebrow">Reservations</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-espresso-800 sm:text-5xl">
            Reserve your <span className="italic text-champagne-500">moment</span>
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-espresso-600">
            Share a few details and our front-of-house team will confirm your appointment by email
            or phone within one business day. Your inquiry is sent directly to the studio — nothing
            is automated beyond that.
          </p>
          <div className="mt-10 flex items-start gap-4 border border-espresso-400/15 bg-ivory-50 p-6">
            <CalendarDays size={22} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-champagne-500" />
            <p className="text-sm font-light leading-relaxed text-espresso-500">
              Prefer to speak with someone? Call the studio during opening hours and we will gladly
              arrange everything personally.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-3">
          {success ? (
            <div
              role="status"
              aria-live="polite"
              className="flex h-full flex-col items-center justify-center border border-champagne-400/40 bg-ivory-50 px-8 py-20 text-center"
            >
              <CheckCircle2 size={52} strokeWidth={1.2} aria-hidden="true" className="text-champagne-500" />
              <h3 className="mt-6 font-serif text-3xl text-espresso-800">Thank you, truly</h3>
              <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-espresso-500">
                Your appointment inquiry has been received and saved for the studio team. We will
                reach out within one business day to confirm the details.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="btn-outline mt-10"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Appointment inquiry form"
              className="border border-espresso-400/15 bg-ivory-50 p-7 sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="appointment-name" className="field-label">
                    Full Name <span aria-hidden="true" className="text-blush-400">*</span>
                  </label>
                  <input
                    id="appointment-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={set('name')}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'appointment-name-error' : undefined}
                    className="field-input"
                    placeholder="Jane Doe"
                  />
                  {errors.name && (
                    <p id="appointment-name-error" role="alert" className="mt-2 text-xs text-blush-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="appointment-email" className="field-label">
                    Email <span aria-hidden="true" className="text-blush-400">*</span>
                  </label>
                  <input
                    id="appointment-email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={set('email')}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'appointment-email-error' : undefined}
                    className="field-input"
                    placeholder="jane@example.com"
                  />
                  {errors.email && (
                    <p id="appointment-email-error" role="alert" className="mt-2 text-xs text-blush-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="appointment-phone" className="field-label">
                    Phone <span aria-hidden="true" className="text-blush-400">*</span>
                  </label>
                  <input
                    id="appointment-phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={set('phone')}
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'appointment-phone-error' : undefined}
                    className="field-input"
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && (
                    <p id="appointment-phone-error" role="alert" className="mt-2 text-xs text-blush-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="appointment-service" className="field-label">
                    Service <span aria-hidden="true" className="text-blush-400">*</span>
                  </label>
                  <select
                    id="appointment-service"
                    value={values.service}
                    onChange={set('service')}
                    aria-required="true"
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? 'appointment-service-error' : undefined}
                    className="field-input appearance-none"
                  >
                    <option value="">Select a service…</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                    <option value="Consultation">Not sure yet — consultation</option>
                  </select>
                  {errors.service && (
                    <p id="appointment-service-error" role="alert" className="mt-2 text-xs text-blush-400">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="appointment-date" className="field-label">
                    Preferred Date <span aria-hidden="true" className="text-blush-400">*</span>
                  </label>
                  <input
                    id="appointment-date"
                    type="date"
                    min={today}
                    value={values.preferredDate}
                    onChange={set('preferredDate')}
                    aria-required="true"
                    aria-invalid={!!errors.preferredDate}
                    aria-describedby={errors.preferredDate ? 'appointment-date-error' : undefined}
                    className="field-input"
                  />
                  {errors.preferredDate && (
                    <p id="appointment-date-error" role="alert" className="mt-2 text-xs text-blush-400">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="appointment-message" className="field-label">
                    Message <span className="normal-case tracking-normal text-espresso-400">(optional)</span>
                  </label>
                  <textarea
                    id="appointment-message"
                    rows={4}
                    value={values.message}
                    onChange={set('message')}
                    className="field-input resize-none"
                    placeholder="Anything we should know — occasion, preferences, timing…"
                  />
                </div>
              </div>

              {serverError && (
                <p role="alert" className="mt-6 border border-blush-300 bg-blush-100 p-4 text-sm text-espresso-700">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  'Request Appointment'
                )}
              </button>

              <p className="mt-4 text-center text-xs font-light text-espresso-400">
                <span aria-hidden="true" className="text-blush-400">*</span> Required fields. Your
                details are used only to arrange your visit.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
