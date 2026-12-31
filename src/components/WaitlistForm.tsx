import { type FormEvent, useState } from 'react';
import { CheckCircle2, Loader2, Mail, MessageCircle } from 'lucide-react';
import { site } from '../config/site';
import { waitlistContent, type WaitlistRole } from '../data/content';

interface WaitlistFormProps {
  role: WaitlistRole;
  onRoleChange: (role: WaitlistRole) => void;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export function WaitlistForm({ role, onRoleChange }: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const isOrganizer = role === 'organizer';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'loading') return;

    // Honeypot triggered: pretend success quietly without hitting API.
    if (botcheck) {
      setStatus('success');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: 'New CAMPFIRE Early Access Signup',
          from_name: 'CAMPFIRE Landing Page',
          role: isOrganizer ? 'Guide / Organizer' : 'Hiker / Explorer',
          email: email.trim(),
          organization: isOrganizer ? organization.trim() : '',
          whatsapp: isOrganizer ? whatsapp.trim() : '',
          botcheck: false,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && data.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(
          data.message || 'Something went wrong while saving your spot. Please try again.',
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'We could not reach our signup service right now. Please check your connection or message us directly.',
      );
    }
  };

  const resetForAnother = () => {
    setEmail('');
    setOrganization('');
    setWhatsapp('');
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section
      id="waitlist"
      className="bg-[#EFE8DC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D96B27]">
            {waitlistContent.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#1B2622] sm:text-4xl">
            {waitlistContent.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#5C6660]">
            {waitlistContent.subtitle}
          </p>
        </div>

        <div className="mt-10 rounded-3xl bg-[#F7F3EC] p-6 shadow-lg shadow-[#10211D]/6 ring-1 ring-[#1B2622]/8 sm:p-9">
          {status === 'success' ? (
            <div className="py-6 text-center" role="status" aria-live="polite">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#10211D] text-[#E88B44]">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[#1B2622]">
                You’re on the campfire list.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C6660]">
                {isOrganizer
                  ? 'Thank you for stepping up as a founding guide or organizer. We’ll reach out when South Sinai onboarding opens.'
                  : 'Thank you for joining early. We’ll send one warm note when the South Sinai beta opens.'}
              </p>
              <button
                type="button"
                onClick={resetForAnother}
                className="mt-6 cursor-pointer text-sm font-semibold text-[#D96B27] underline decoration-[#D96B27]/40 underline-offset-4 hover:text-[#10211D]"
              >
                Add another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
              {/* Hidden honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Segmented role toggle */}
              <fieldset>
                <legend className="sr-only">I am joining as a</legend>
                <div className="grid grid-cols-2 rounded-full bg-[#EFE8DC] p-1">
                  <button
                    type="button"
                    aria-pressed={role === 'hiker'}
                    onClick={() => onRoleChange('hiker')}
                    className={`cursor-pointer rounded-full px-3 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27] ${
                      role === 'hiker'
                        ? 'bg-[#10211D] text-[#F7F3EC] shadow-xs'
                        : 'text-[#5C6660] hover:text-[#1B2622]'
                    }`}
                  >
                    {waitlistContent.roles.hiker}
                  </button>
                  <button
                    type="button"
                    aria-pressed={role === 'organizer'}
                    onClick={() => onRoleChange('organizer')}
                    className={`cursor-pointer rounded-full px-3 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27] ${
                      role === 'organizer'
                        ? 'bg-[#10211D] text-[#F7F3EC] shadow-xs'
                        : 'text-[#5C6660] hover:text-[#1B2622]'
                    }`}
                  >
                    {waitlistContent.roles.organizer}
                  </button>
                </div>
              </fieldset>

              {/* Email */}
              <div>
                <label
                  htmlFor="waitlist-email"
                  className="block text-sm font-semibold text-[#1B2622]"
                >
                  Email address
                </label>
                <input
                  id="waitlist-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 block w-full rounded-xl border border-[#1B2622]/15 bg-white px-4 py-3 text-base text-[#1B2622] placeholder:text-[#5C6660]/65 transition-colors focus:border-[#D96B27] focus:outline-none focus:ring-2 focus:ring-[#D96B27]/25"
                />
              </div>

              {/* Extra fields smoothly revealed for Guide / Organizer */}
              <div
                aria-hidden={!isOrganizer}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  isOrganizer ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 gap-5 pt-1 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="waitlist-org"
                        className="block text-sm font-semibold text-[#1B2622]"
                      >
                        Group or Organization Name
                      </label>
                      <input
                        id="waitlist-org"
                        name="organization"
                        type="text"
                        required={isOrganizer}
                        disabled={!isOrganizer}
                        tabIndex={isOrganizer ? 0 : -1}
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g., Sinai Trails Collective"
                        className="mt-2 block w-full rounded-xl border border-[#1B2622]/15 bg-white px-4 py-3 text-base text-[#1B2622] placeholder:text-[#5C6660]/65 transition-colors focus:border-[#D96B27] focus:outline-none focus:ring-2 focus:ring-[#D96B27]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="waitlist-whatsapp"
                        className="block text-sm font-semibold text-[#1B2622]"
                      >
                        WhatsApp Number{' '}
                        <span className="font-normal text-[#5C6660]">(optional)</span>
                      </label>
                      <input
                        id="waitlist-whatsapp"
                        name="whatsapp"
                        type="tel"
                        autoComplete="tel"
                        disabled={!isOrganizer}
                        tabIndex={isOrganizer ? 0 : -1}
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder={site.whatsappDisplay}
                        className="mt-2 block w-full rounded-xl border border-[#1B2622]/15 bg-white px-4 py-3 text-base text-[#1B2622] placeholder:text-[#5C6660]/65 transition-colors focus:border-[#D96B27] focus:outline-none focus:ring-2 focus:ring-[#D96B27]/25"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Error banner with WhatsApp / Email fallbacks */}
              {status === 'error' && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#B84A27]/25 bg-[#FDEEE7] p-4 text-sm text-[#6E2A14]"
                >
                  <p className="font-medium">{errorMessage}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
                    <a
                      href={site.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#10211D] underline underline-offset-2 hover:text-[#D96B27]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp ({site.whatsappDisplay})
                    </a>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex items-center gap-1.5 text-[#10211D] underline underline-offset-2 hover:text-[#D96B27]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      {site.email}
                    </a>
                  </div>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D96B27] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#E88B44] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC] focus-visible:ring-[#D96B27] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Saving your spot...
                  </>
                ) : isOrganizer ? (
                  'Apply as Founding Organizer'
                ) : (
                  'Join Early Access'
                )}
              </button>

              <p className="text-center text-xs text-[#5C6660]">
                {waitlistContent.reassurance}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
