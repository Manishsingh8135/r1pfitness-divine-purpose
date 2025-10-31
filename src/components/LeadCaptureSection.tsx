import { useState, useEffect } from 'react';
import { ChevronRight, CheckCircle, Sparkles, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface FormData {
  name: string;
  email: string;
  phone: string;
  current_challenge: string;
  goal: string;
  commitment_level: string;
}

export function LeadCaptureSection() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [buttonHovered, setButtonHovered] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    current_challenge: '',
    goal: '',
    commitment_level: ''
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const commitmentOptions = [
    { value: 'ready', label: "I'm ready to invest now", emoji: '🔥' },
    { value: 'exploring', label: "I'm exploring options", emoji: '🤔' },
    { value: 'planning', label: "Planning for next quarter", emoji: '📅' }
  ];

  const handleContinue = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (canProceed()) {
      setStep(step + 1);
    }
  };

  const handleBack = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async (e?: React.MouseEvent<HTMLButtonElement>) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!canProceed() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('leads')
        .insert([{
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          current_challenge: formData.current_challenge,
          goal: formData.goal,
          commitment_level: formData.commitment_level
        }]);

      if (error) {
        if (error.code === '23505') {
          alert('This email is already registered. We\'ll be in touch soon!');
        } else {
          throw error;
        }
      } else {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return formData.email.trim().length > 0 && formData.email.includes('@');
      case 3:
        return formData.current_challenge.trim().length > 0 && formData.goal.trim().length > 0;
      case 4:
        return formData.commitment_level.length > 0;
      default:
        return false;
    }
  };

  if (isSuccess) {
    return (
      <section className="py-20 px-6 lg:px-8 relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-500 rounded-full opacity-40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-2xl mx-auto relative">
          <div className="relative p-12 rounded-3xl bg-gradient-to-br from-yellow-500/20 via-yellow-600/10 to-transparent backdrop-blur-xl border border-yellow-500/30 shadow-[0_0_100px_rgba(218,165,32,0.3)] text-center animate-breathe">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-500/10 to-transparent animate-pulse" />

            <div className="relative">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-yellow-500/30 to-yellow-600/30 border-4 border-yellow-500/50 flex items-center justify-center animate-bounce">
                <CheckCircle className="w-10 h-10 text-yellow-500 animate-glow-pulse" />
              </div>

              <h3 className="text-4xl font-bold mb-4 animate-slide-up">Welcome to the Journey</h3>
              <p className="text-xl text-gray-300 mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                Your application has been received. Check your email within 24 hours for next steps.
              </p>
              <p className="text-gray-400 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                We're excited to potentially walk with you on this path of divine alignment.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-yellow-500">Begin Your Application</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Transformation</span> Starts Here
          </h2>
          <p className="text-lg text-gray-400">Answer a few questions to see if you're a fit</p>
        </div>

        <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(218,165,32,0.1)]">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-500/5 to-transparent" />

          <div className="relative mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-yellow-500">Step {step} of {totalSteps}</span>
              <span className="text-sm text-gray-400">{Math.round(progress)}% Complete</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-600 to-yellow-500 transition-all duration-500 ease-out rounded-full shadow-[0_0_15px_rgba(218,165,32,0.5)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="relative min-h-[300px] md:min-h-[350px]">
            {step === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="animate-slide-up">
                  <label className="block text-lg font-semibold mb-3">What's your full name?</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-lg focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 placeholder:text-gray-600 focus:shadow-[0_0_20px_rgba(218,165,32,0.3)]"
                    autoFocus
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="animate-slide-up">
                  <label className="block text-lg font-semibold mb-3">What's your email address?</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-lg focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 placeholder:text-gray-600 focus:shadow-[0_0_20px_rgba(218,165,32,0.3)]"
                    autoFocus
                  />
                </div>
                <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <label className="block text-lg font-semibold mb-3">Phone number (optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-lg focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 placeholder:text-gray-600 focus:shadow-[0_0_20px_rgba(218,165,32,0.3)]"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="animate-slide-up">
                  <label className="block text-lg font-semibold mb-3">What's your biggest challenge right now?</label>
                  <textarea
                    value={formData.current_challenge}
                    onChange={(e) => setFormData({ ...formData, current_challenge: e.target.value })}
                    placeholder="Share what's holding you back..."
                    rows={4}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-lg focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 placeholder:text-gray-600 resize-none focus:shadow-[0_0_20px_rgba(218,165,32,0.3)]"
                    autoFocus
                  />
                </div>
                <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <label className="block text-lg font-semibold mb-3">What do you want to achieve in the next 12 months?</label>
                  <textarea
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    placeholder="Describe your vision..."
                    rows={4}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-lg focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 placeholder:text-gray-600 resize-none focus:shadow-[0_0_20px_rgba(218,165,32,0.3)]"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="animate-slide-up">
                  <label className="block text-lg font-semibold mb-4">Where are you in your journey?</label>
                  <div className="space-y-3">
                    {commitmentOptions.map((option, idx) => (
                      <button
                        key={option.value}
                        onClick={() => setFormData({ ...formData, commitment_level: option.value })}
                        className={`w-full p-5 rounded-2xl border-2 transition-all duration-300 text-left flex items-center gap-4 animate-slide-up transform hover:scale-102 active:scale-95 ${
                          formData.commitment_level === option.value
                            ? 'border-yellow-500 bg-yellow-500/10 shadow-[0_0_30px_rgba(218,165,32,0.3)]'
                            : 'border-white/10 bg-white/5 hover:border-yellow-500/30 hover:bg-white/10'
                        }`}
                        style={{ animationDelay: `${idx * 0.1}s` }}
                        type="button"
                      >
                        <span className="text-3xl transition-transform hover:scale-110">{option.emoji}</span>
                        <span className="text-lg font-medium">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-full font-semibold hover:bg-white/10 active:scale-95 transition-all duration-300"
                disabled={isSubmitting}
                type="button"
              >
                Back
              </button>
            )}

            {step < totalSteps ? (
              <button
                onClick={handleContinue}
                disabled={!canProceed()}
                className="flex-1 group relative px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full font-bold text-lg overflow-hidden transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none enabled:hover:shadow-[0_0_40px_rgba(218,165,32,0.6)] enabled:hover:scale-105 enabled:active:scale-95"
                type="button"
                onMouseEnter={() => setButtonHovered(true)}
                onMouseLeave={() => setButtonHovered(false)}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Continue
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canProceed() || isSubmitting}
                className="flex-1 group relative px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full font-bold text-lg overflow-hidden transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none enabled:hover:shadow-[0_0_40px_rgba(218,165,32,0.6)] enabled:hover:scale-105 enabled:active:scale-95"
                type="button"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application
                      <CheckCircle className="w-5 h-5" />
                    </>
                  )}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
