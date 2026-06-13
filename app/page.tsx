export default function Home() {
  const checks = [
    "Privacy policy completeness",
    "Cookie consent banner",
    "Data collection form audit",
    "Third-party tracker detection",
    "Right-to-erasure links",
    "DPA & legal basis analysis",
  ];

  const faqs = [
    {
      q: "How does the crawler work?",
      a: "You submit your SaaS URL. Our crawler visits your pages, extracts privacy policies, cookie banners, and forms, then runs AI analysis against GDPR Article requirements.",
    },
    {
      q: "Do I need technical knowledge to use this?",
      a: "No. You get a plain-English compliance report with a checklist of gaps and step-by-step fixes — no legal or dev expertise required.",
    },
    {
      q: "Is my data kept private?",
      a: "We only store the URLs you submit and the generated reports. We never store your users' data and delete scan data after 30 days.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Scan your SaaS for{" "}
          <span className="text-[#58a6ff]">GDPR compliance gaps</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Paste your URL. Our crawler audits your privacy policy, cookies, and data forms against GDPR requirements and delivers a fix-it report in minutes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Compliance Scan — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. Instant access after payment.</p>

        <ul className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
          {checks.map((c) => (
            <li key={c} className="flex items-start gap-2 bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3 text-sm">
              <span className="text-[#3fb950] mt-0.5">&#10003;</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-sm text-[#6e7681] mb-6">per month</p>
          <ul className="text-sm text-left space-y-2 mb-8">
            {["Unlimited scans", "Full AI compliance report", "Actionable fix checklist", "Email PDF export", "Priority support"].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950]">&#10003;</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl px-6 py-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        &copy; {new Date().getFullYear()} GDPR Compliance Checker. All rights reserved.
      </footer>
    </main>
  );
}
