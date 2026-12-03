import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { api, API_CONFIG } from '../services/api';
import type { ContactPayload, ContactResponse, ValidationErrors } from '../types';
import { validateContactPayload } from '../utils/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

const INITIAL_FORM: ContactPayload = {
  name: '',
  email: '',
  organization: '',
  topic: 'Konsultasi Proyek AI',
  message: '',
};

const TOPICS: ContactPayload['topic'][] = [
  'Konsultasi Proyek AI',
  'Pengembangan Web & Sistem',
  'Kolaborasi Riset',
  'Media & Redaksi',
];

export default function ContactPage() {
  usePageMeta({
    title: 'Hubungi Kami',
    description:
      'Kirim pertanyaan proyek kecerdasan buatan, pengembangan aplikasi web, atau kolaborasi redaksi kepada tim Kosmika Labs.',
  });

  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [response, setResponse] = useState<ContactResponse | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateContactPayload(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const result = await api.submitContact(form);
      setResponse(result);
      setForm(INITIAL_FORM);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Terjadi kendala saat mengirim pesan. Silakan coba kembali.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Context */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-sky-300">
              Korespondensi &amp; Konsultasi
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Hubungi Kosmika Labs
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Bagikan kebutuhan proyek, rancangan arsitektur, atau pertanyaan redaksi Anda. Tim
              kami meninjau setiap pesan secara langsung tanpa balasan otomatis generik.
            </p>

            <div className="mt-10 space-y-6 border-t border-slate-800 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">Surel Resmi</p>
                  <p className="mt-0.5 text-slate-400">halo@kosmikalabs.id</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">Studio Jakarta</p>
                  <p className="mt-0.5 text-slate-400">
                    Kawasan Kemang Timur, Jakarta Selatan, DKI Jakarta 12730
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-xl border border-slate-800/90 bg-[#090f1e] p-5 text-xs leading-relaxed text-slate-400">
              <p className="font-semibold text-slate-200">Kontrak Integrasi API</p>
              <p className="mt-1.5">
                Formulir ini mengirim payload JSON terstruktur melalui{' '}
                <code className="font-mono text-sky-300">api.submitContact()</code> dengan mode{' '}
                <code className="font-mono text-slate-200">
                  {API_CONFIG.useMock ? 'Mock Terstruktur' : API_CONFIG.baseUrl}
                </code>{' '}
                yang siap disambungkan ke endpoint <code className="font-mono text-sky-300">POST /contact</code> Rust Axum.
              </p>
            </div>
          </div>

          {/* Right Column: Validated Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1222] p-6 sm:p-9">
              {response ? (
                <div
                  role="status"
                  data-testid="contact-success"
                  className="py-6"
                >
                  <CheckCircle2 className="h-10 w-10 text-emerald-400" aria-hidden="true" />
                  <h2 className="mt-4 font-display text-2xl font-bold text-white">
                    Pesan Berhasil Diterima
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {response.message}
                  </p>
                  <div className="mt-6 rounded-xl border border-slate-800 bg-[#070c18] p-4 font-mono text-xs text-slate-300">
                    <p>Nomor Referensi: {response.id}</p>
                    <p className="mt-1 text-slate-400">
                      Waktu Diterima: {new Date(response.receivedAt).toLocaleString('id-ID')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResponse(null)}
                    className="mt-7 rounded-lg border border-slate-700 px-4 py-2.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400 hover:text-sky-200"
                  >
                    Kirim Pesan Lainnya
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Contoh: Dian Pratama"
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#070c18] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="nama@perusahaan.id"
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#070c18] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Perusahaan / Institusi
                      </label>
                      <input
                        id="contact-org"
                        name="organization"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, organization: e.target.value }));
                          if (errors.organization)
                            setErrors((prev) => ({ ...prev, organization: undefined }));
                        }}
                        aria-invalid={Boolean(errors.organization)}
                        aria-describedby={errors.organization ? 'contact-org-error' : undefined}
                        placeholder="Nama instansi atau organisasi"
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#070c18] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                      {errors.organization && (
                        <p
                          id="contact-org-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.organization}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Topik Diskusi
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={form.topic}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            topic: e.target.value as ContactPayload['topic'],
                          }))
                        }
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#070c18] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                      >
                        {TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Ringkasan Kebutuhan
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Ceritakan ruang lingkup sistem, target waktu, atau pertanyaan teknis Anda..."
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-[#070c18] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{submitting ? 'Mengirim Pesan...' : 'Kirim Pesan'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
