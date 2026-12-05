import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
  ExternalLink,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { personalInfo, socialProfiles } from '../data/portfolioData';
import { SocialLogo } from './TechIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedNotice(true);
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    formData.subject || `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  const linkedInProfile = socialProfiles.find((p) => p.id === 'linkedin');
  const githubProfile = socialProfiles.find((p) => p.id === 'github');

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's"
          highlight="Connect"
          subtitle="Have an opportunity, project idea, or just want to connect? Feel free to reach out. I'd love to hear from you!"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between space-y-5 lg:col-span-5"
          >
            <div className="rounded-3xl border border-slate-800/90 bg-[#0b1224]/90 p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">Direct Contact</h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Prefer direct outreach? Connect via email, LinkedIn, or GitHub.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email Card */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="block truncate text-sm font-semibold text-white hover:text-cyan-300"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-white">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>

                {/* LinkedIn & GitHub */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {linkedInProfile && (
                    <a
                      href={linkedInProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm font-semibold text-slate-200 transition-all hover:border-blue-500/50 hover:text-white"
                    >
                      <span className="flex items-center gap-2.5">
                        <SocialLogo
                          id="linkedin"
                          className="h-5 w-5 text-[#0a66c2]"
                        />
                        LinkedIn
                      </span>
                      <ExternalLink className="h-4 w-4 text-slate-400" />
                    </a>
                  )}

                  {githubProfile && (
                    <a
                      href={githubProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm font-semibold text-slate-200 transition-all hover:border-slate-500/60 hover:text-white"
                    >
                      <span className="flex items-center gap-2.5">
                        <SocialLogo id="github" className="h-5 w-5 text-white" />
                        GitHub
                      </span>
                      <ExternalLink className="h-4 w-4 text-slate-400" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="gradient-border-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>
                <strong>Integration Notice:</strong> This static portfolio form requires a backend endpoint or service (such as Web3Forms, Formspree, or EmailJS) to deliver messages automatically. Submitting will let you send directly via your email client.
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-slate-700/90 bg-slate-900/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-700/90 bg-slate-900/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="w-full rounded-xl border border-slate-700/90 bg-slate-900/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-slate-700/90 bg-slate-900/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-all duration-300 hover:scale-[1.01] hover:from-blue-500 hover:to-violet-500"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>

            <AnimatePresence>
              {submittedNotice && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="mt-5 rounded-2xl border border-blue-500/40 bg-blue-500/10 p-4 text-sm text-slate-200"
                >
                  <p className="font-semibold text-blue-300">
                    Backend form endpoint not configured yet
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    To avoid pretending your message was sent, no network request was dispatched. You can send your drafted message directly using your email app below:
                  </p>
                  <a
                    href={mailtoHref}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open Email Client ({personalInfo.email})
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
