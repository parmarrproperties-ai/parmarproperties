'use client';

import React, { useState } from 'react';
import { Lock, Shield, CheckCircle2, X, Phone, User, Mail, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/site/components/ui/ScrollReveal';

import { HOME_PAGE_CONTENT } from '@/site/data/content/home.content';
import { submitLead } from '@/site/lib/supabase/leads';

interface PrivateOpportunitiesProps {
  minimal?: boolean;
}

const REQUIREMENTS = ['Buy a home', 'Rent a home', 'Resale property', 'Commercial / office', 'Investment'];

/**
 * "Private Opportunities": explains what off-market listings are and collects a
 * requirement. One short form, no OTP (there is no real SMS verification yet, so
 * the lead is saved as unverified and an advisor calls back).
 */
// `minimal` is kept for existing call sites; the layout is the same everywhere.
export function PrivateOpportunities(_props: PrivateOpportunitiesProps) {
  const privContent = HOME_PAGE_CONTENT.privateOpportunities;
  const [modalOpen, setModalOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requirement, setRequirement] = useState(REQUIREMENTS[0]);
  const [budget, setBudget] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const openModal = () => {
    setSubmitted(false);
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!fullName.trim() || digits.length < 10) {
      setError('Please enter your name and a 10-digit mobile number.');
      return;
    }
    setLoading(true);
    setError('');
    const result = await submitLead({
      fullName: fullName.trim(),
      phone: digits,
      email: email.trim() || undefined,
      sourceSlug: 'private_opportunities_otp',
      budgetRange: budget.trim() || undefined,
      message: `Private Opportunities request. Requirement: ${requirement}${budget.trim() ? `. Budget: ${budget.trim()}` : ''}`,
    });
    setLoading(false);
    if (result.success) setSubmitted(true);
    else setError('Sorry, we could not send your request. Please call or WhatsApp +91 93222 32899.');
  };

  return (
    <section id={privContent.sectionId || 'private-opportunities'} className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#CFD1CA]">
      <ScrollReveal animation="fade-up">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-8 border-b border-[#CFD1CA] gap-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/5 border border-black/10 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#5B605F] mb-3">
              <Lock className="w-3 h-3 text-[#C5282F]" />
              <span>{privContent.badge}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#15181A] tracking-tight mb-4">
              {privContent.heading}
            </h2>

            <div className="space-y-2 text-sm text-[#5B605F] font-sans leading-relaxed">
              {privContent.paragraphs.map((p, idx) => (
                <p key={idx} className={idx === privContent.paragraphs.length - 1 ? 'text-[#15181A]/85 font-medium' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-start lg:items-end gap-2.5">
            <button
              type="button"
              onClick={openModal}
              className="px-7 py-3.5 bg-[#C5282F] hover:bg-[#A31D23] text-white text-xs uppercase tracking-[0.2em] font-bold transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2.5 cursor-pointer"
            >
              <Shield className="w-4 h-4 text-white" />
              <span>{privContent.ctaButton.text}</span>
            </button>
            <span className="text-[11px] text-[#8E9291] font-sans">{privContent.ctaButton.disclaimer}</span>
          </div>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {privContent.explainer.map((item, i) => (
              <div key={item.title} className="border-l-2 border-[#C5282F] pl-4">
                <dt className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#15181A] mb-1.5">
                  {String(i + 1).padStart(2, '0')} · {item.title}
                </dt>
                <dd className="text-sm text-[#5B605F] leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
      </ScrollReveal>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-opps-title"
        >
          <div className="relative w-full max-w-lg bg-[#F7F7F4] border border-[#CFD1CA] shadow-2xl p-5 sm:p-8 text-[#15181A] max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#5B605F] hover:text-[#15181A] hover:bg-black/5 rounded-full transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 bg-[#C5282F]/10 border border-[#C5282F]/20 text-[#C5282F] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl text-[#15181A] font-light">Request received</h3>
                <p className="text-sm text-[#5B605F] max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{fullName}</strong>. A senior advisor will call you on <strong>{phone}</strong> if a
                  matching off-market property is available.
                </p>
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2.5 bg-[#15181A] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#C5282F] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="mb-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#C5282F]/10 text-[#C5282F] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
                    <Lock className="w-3 h-3" /> Private Opportunities
                  </div>
                  <h3 id="private-opps-title" className="font-serif text-2xl sm:text-3xl text-[#15181A] font-light">
                    Share your requirement
                  </h3>
                  <p className="text-xs text-[#5B605F] mt-1">
                    We will match it with off-market properties that are not listed online and call you back.
                  </p>
                </div>

                <label className="block">
                  <span className="block text-[11px] uppercase tracking-wider font-semibold mb-1">Full name *</span>
                  <span className="relative block">
                    <User className="w-4 h-4 text-[#5B605F] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#CFD1CA] focus:border-[#C5282F] focus:outline-none text-sm"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="block text-[11px] uppercase tracking-wider font-semibold mb-1">Mobile number *</span>
                  <span className="flex">
                    <span className="inline-flex items-center px-3.5 text-xs bg-[#EDEEE9] border border-r-0 border-[#CFD1CA] text-[#5B605F] font-semibold">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#CFD1CA] focus:border-[#C5282F] focus:outline-none text-sm"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="block text-[11px] uppercase tracking-wider font-semibold mb-1">Email (optional)</span>
                  <span className="relative block">
                    <Mail className="w-4 h-4 text-[#5B605F] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#CFD1CA] focus:border-[#C5282F] focus:outline-none text-sm"
                    />
                  </span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="block text-[11px] uppercase tracking-wider font-semibold mb-1">Looking to</span>
                    <select
                      value={requirement}
                      onChange={(e) => setRequirement(e.target.value)}
                      className="w-full px-3 py-2.5 bg-white border border-[#CFD1CA] focus:border-[#C5282F] focus:outline-none text-sm"
                    >
                      {REQUIREMENTS.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="block text-[11px] uppercase tracking-wider font-semibold mb-1">Budget (optional)</span>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. ₹8–12 Cr"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#CFD1CA] focus:border-[#C5282F] focus:outline-none text-sm"
                    />
                  </label>
                </div>

                {error && <p className="text-xs text-[#C5282F]" role="alert">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#C5282F] hover:bg-[#A31D23] disabled:opacity-50 text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  {loading ? 'Sending…' : (
                    <>
                      <span>Request a call back</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
                <p className="text-[11px] text-[#8E9291] flex items-center gap-1.5">
                  <Phone className="w-3 h-3" /> Prefer to talk now? Call or WhatsApp +91 93222 32899.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
