import { useState } from 'react';
import { ChevronDown, Shield, Target, Clock, DollarSign, TrendingUp, Users } from 'lucide-react';

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: 'Getting Started',
      icon: Target,
      questions: [
        {
          q: "Is this right for me?",
          a: "This program is designed for men ages 25-45 who feel misaligned—whether in faith, fitness, focus, or mission. If you're tired of feeling stuck, scattered, or like you're living below your potential, this is for you. You don't need to be perfect. You just need to be ready to show up and do the work."
        },
        {
          q: "Do I need to be Christian or religious?",
          a: "This program is faith-based and rooted in Christian principles, but you don't need to be deeply religious to benefit. If you're open to exploring faith as a foundation for alignment, you'll fit right in. We welcome men at all stages of their spiritual journey."
        },
        {
          q: "What if I'm too far gone or have failed before?",
          a: "That's exactly why this program exists. Hip built this for men who've tried everything and still feel lost. Your past failures don't disqualify you—they prepare you. This isn't about perfection; it's about progress and realignment. You're not too far gone. You're exactly where you need to be to start."
        }
      ]
    },
    {
      category: 'Program Details',
      icon: Clock,
      questions: [
        {
          q: "What's the time commitment?",
          a: "6 weeks, 90 minutes per week for live Zoom sessions (every week, same day/time). Plus optional daily practices (10-15 minutes) using the Alignment Workbook. Total: ~2 hours per week. If you can't make it live, all sessions are recorded with lifetime access."
        },
        {
          q: "What if I miss a live session?",
          a: "Life happens. Every session is recorded and available within 24 hours. You'll have lifetime access to all replays, so you can catch up anytime. Plus, the private community keeps you connected between sessions."
        },
        {
          q: "When does the program start?",
          a: "The next cohort starts [INSERT DATE]. Spots are limited to 30 founding members to keep the group intimate and focused. Once you join, you'll get immediate access to the private community and pre-work materials."
        },
        {
          q: "What exactly happens each week?",
          a: "Week 1: Spirit (foundation & gratitude) • Week 2: Mind (reprogram beliefs) • Week 3: Body (discipline as worship) • Week 4: Stewardship (manage what you have) • Week 5: Reset Protocol (bounce back faster) • Week 6: Multiply (90-day plan & legacy). Each session includes teaching, Q&A, and actionable steps."
        }
      ]
    },
    {
      category: 'Investment & Value',
      icon: DollarSign,
      questions: [
        {
          q: "What's included for $197?",
          a: "Everything: 6 live 90-minute Zoom sessions with Hip • Lifetime replay access • Alignment Workbook (weekly exercises & reflection prompts) • Private Telegram/Discord community • Weekly Q&A access to Hip • Operation Double Rise (gift a seat at 50% off). Total value: $2,000+. Founding member price: $197 (save $100)."
        },
        {
          q: "Are there payment plans or hidden costs?",
          a: "No hidden costs. $197 is the full price—one payment, lifetime access. No upsells, no recurring fees. If you need a payment plan, reach out to Hip directly. We'll work something out. This program is about transformation, not gatekeeping."
        },
        {
          q: "Is there a refund policy?",
          a: "100% Alignment Guarantee: If you show up to all 6 sessions, do the work, and you're not stronger, clearer, and more aligned—we'll refund every penny. No questions asked. We're that confident this works."
        }
      ]
    },
    {
      category: 'Results & Proof',
      icon: TrendingUp,
      questions: [
        {
          q: "How fast will I see results?",
          a: "Most men report feeling more clarity and direction within the first 2 weeks. Physical and mental shifts become obvious by week 3-4. By week 6, you'll have a clear 90-day plan and the tools to stay aligned. This isn't a quick fix—it's a foundation you'll build on for life."
        },
        {
          q: "What if it doesn't work for me?",
          a: "If you show up, do the work, and stay engaged, it will work. But if you're not satisfied, we have a 100% money-back guarantee (see above). The only way this doesn't work is if you don't show up. Hip will personally make sure you succeed."
        },
        {
          q: "Can I see proof this works?",
          a: "Hip Rivera is a U.S. Army veteran and founder of R1P Fitness, where he's helped hundreds of men transform their lives. This program is built from 10+ years of coaching, personal transformation, and faith-based discipline. Testimonials and case studies are available in the private community."
        }
      ]
    },
    {
      category: 'Community & Support',
      icon: Users,
      questions: [
        {
          q: "Who else is in this program?",
          a: "30 founding members—men like you who are ready to get aligned. Expect a mix of entrepreneurs, veterans, fathers, and leaders who are serious about transformation. This isn't a casual group. Everyone is vetted and committed."
        },
        {
          q: "What happens after the 6 weeks?",
          a: "You'll have lifetime access to all recordings, the workbook, and the community. Plus, you'll have a personalized 90-day action plan to keep the momentum going. Hip also offers advanced programs and 1-on-1 coaching for those who want to go deeper."
        },
        {
          q: "Can I bring a friend or gift this to someone?",
          a: "Yes! Use code DOUBLE RISE within 72 hours of your enrollment to gift a seat to someone at 50% off ($98.50). This is part of Operation Double Rise—helping men rise together. Brotherhood multiplies impact."
        }
      ]
    },
    {
      category: 'About Hip',
      icon: Shield,
      questions: [
        {
          q: "Who is Hip Rivera?",
          a: "Hip is a U.S. Army veteran, founder of R1P Fitness, and a man who rebuilt his life from the ground up through faith, discipline, and alignment. After years of feeling lost post-military, he discovered the 4-pillar framework (Spirit, Mind, Body, Mission) that transformed his life. Now he's dedicated to helping other men do the same."
        },
        {
          q: "Why should I trust Hip?",
          a: "Hip has walked the path you're on. He's not a guru or motivational speaker—he's a veteran who knows what it's like to feel misaligned and fight your way back. He's coached hundreds of men through R1P Fitness and built this program from real experience, not theory. Plus, he's personally involved in every session."
        }
      ]
    }
  ];

  const toggleQuestion = (questionIndex: number) => {
    setOpenIndex(openIndex === questionIndex ? null : questionIndex);
  };

  return (
    <section className="py-20 md:py-32 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500">
            Got Questions?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto">
            Everything you need to know about The Alignment Blueprint
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-12 max-w-5xl mx-auto">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-2 md:gap-3 min-w-max md:justify-center pb-2">
              {faqs.map((category, index) => {
              const Icon = category.icon;
              const isActive = activeCategory === index;
              return (
                <button
                  key={index}
                  onClick={() => {
                    setActiveCategory(index);
                    setOpenIndex(null);
                  }}
                  className={`flex items-center gap-2 px-4 md:px-6 py-3 md:py-4 rounded-full font-semibold text-sm md:text-base transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black shadow-[0_0_30px_rgba(218,165,32,0.4)]'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="hidden sm:inline">{category.category}</span>
                  <span className="sm:hidden">{category.category.split(' ')[0]}</span>
                </button>
              );
            })}
            </div>
          </div>
        </div>

        {/* Active Category Questions */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {faqs[activeCategory].questions.map((faq, questionIndex) => {
            const isOpen = openIndex === questionIndex;

            return (
              <div
                key={questionIndex}
                className="group relative rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-yellow-500/30 transition-all duration-300 overflow-hidden"
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleQuestion(questionIndex)}
                  className="w-full p-6 md:p-8 text-left flex items-start justify-between gap-4 transition-all duration-300"
                >
                  <span className="text-lg md:text-xl font-semibold text-white group-hover:text-yellow-400 transition-colors duration-300 pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-6 h-6 text-yellow-400 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-16 md:mt-20 text-center">
          <div className="inline-block p-8 md:p-12 rounded-3xl bg-gradient-to-br from-yellow-500/10 to-amber-500/5 border border-yellow-500/20 backdrop-blur-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Still have questions?
            </h3>
            <p className="text-base md:text-lg text-gray-400 mb-6 max-w-xl mx-auto">
              Hip personally responds to every message. No bots, no sales team—just real conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:hip@alignmentblueprint.com"
                className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full font-bold text-base md:text-lg hover:shadow-[0_0_40px_rgba(218,165,32,0.6)] transition-all duration-300 hover:scale-105 active:scale-95"
              >
                📧 Email Hip
              </a>
              <a
                href="sms:+1234567890?body=Hi Hip, I have a question about The Alignment Blueprint"
                className="px-6 md:px-8 py-3 md:py-4 bg-white/10 border border-white/20 rounded-full font-bold text-base md:text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                💬 Text Hip
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
