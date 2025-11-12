'use client';

import { useState } from 'react';

export default function Home() {
  const [adminHours, setAdminHours] = useState(10);
  const [hourlyValue, setHourlyValue] = useState(75);
  const [weeklySpend, setWeeklySpend] = useState(5000);
  const [email, setEmail] = useState('');

  // Calculator logic
  const crewPointsPerMonth = (weeklySpend * 4.33 * 0.015); // 1.5% back
  const hoursBackPerMonth = Math.min((crewPointsPerMonth / 50), adminHours * 4.33); // Assuming $50/hr for crew work
  const monthlyValue = hoursBackPerMonth * hourlyValue;

  const handleEarlyAccess = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Early access signup:', email);
    alert('Thanks for your interest! We\'ll be in touch soon.');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Column */}
            <div className="w-[500px]">
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                <span className="text-gray-900">★★★★★</span>
                <span className="font-medium">Contractors are saving 1,000s of hours with Crew.</span>
              </div>

              <h1 className="text-5xl font-bold text-[#1e3a5f] mb-6 leading-tight">
                The card that gets work off your plate.
              </h1>

              <p className="text-xl text-gray-700 mb-8">
                Earn <span className="font-bold text-[#1e3a5f]">Crew Points</span> you can use to get real help - estimators, permit runners, invoice chasers, schedulers - inside the Backer app.
              </p>

              <div className="flex gap-4">
                <a
                  href="#early-access"
                  className="bg-[#1e3a5f] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#152d4a] transition"
                >
                  Get Early Access
                </a>
                <button
                  onClick={() => alert('Demo video coming soon!')}
                  className="border-2 border-[#1e3a5f] text-[#1e3a5f] px-8 py-3 rounded-md font-semibold hover:bg-gray-50 transition"
                >
                  Watch the 90 sec demo
                </button>
              </div>
            </div>

            {/* Right Column - Phone Image */}
            <div>
              <img
                src="/crew-phone.png"
                alt="Backer app interface"
                className="h-[625px] w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Visual Cards */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black tracking-tight text-[#1e3a5f] sm:text-5xl font-display">
              How It Works
            </h2>
          </div>

          <div className="flex justify-center gap-8 md:gap-12">
            {/* Card 1 - Earn Points */}
            <div className="group flex flex-col items-center gap-6 p-[10px] text-center w-[400px]">
              <div className="relative w-[380px] h-[252px] rounded-lg overflow-hidden">
                <img src="/01-spend.png" alt="Use your card" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col gap-2 px-4">
                <h3 className="text-[#1e3a5f] text-[30px] leading-[26px] tracking-[-1px] font-bold font-display">Use your card, earn points on every job expense</h3>
                <p className="text-gray-600 text-base">Use the Crew Card for materials, fuel, and rentals. Every dollar earns you Crew Points.</p>
              </div>
            </div>

            {/* Card 2 - Accept Task */}
            <div className="group flex flex-col items-center gap-6 p-[10px] text-center w-[400px]">
              <div className="relative w-[380px] h-[252px] rounded-lg overflow-hidden">
                <img src="/02-tasks.png" alt="Tell us what you need" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col gap-2 px-4">
                <h3 className="text-[#1e3a5f] text-[30px] leading-[26px] tracking-[-1px] font-bold font-display">Tell us what you need done. Our team handles it.</h3>
                <p className="text-gray-600 text-base">Voice or text your request. Example: "Split this plan set by trade and invite our subs."</p>
              </div>
            </div>

            {/* Card 3 - Approve */}
            <div className="group flex flex-col items-center gap-6 p-[10px] text-center w-[400px]">
              <div className="relative w-[380px] h-[252px] rounded-lg overflow-hidden">
                <img src="/03-approve.png" alt="Track and approve" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col gap-2 px-4">
                <h3 className="text-[#1e3a5f] text-[30px] leading-[26px] tracking-[-1px] font-bold font-display">Track task progress. Approve or give feedback.</h3>
                <p className="text-gray-600 text-base">Tasks go from To-Do to In Progress to Ready for Review. You approve before anything goes out.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Your Crew */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#1e3a5f] sm:text-5xl font-display">
              Real construction pros, working remotely for you
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Not AI. Not bots. Real people who know construction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - Who They Are */}
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="text-4xl mb-4">👷</div>
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">Who they are</h3>
              <p className="text-gray-700">
                Experienced estimators, assistant PMs, virtual construction assistants, and trade specialists who speak your language.
              </p>
            </div>

            {/* Card 2 - What They Do */}
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">What they do</h3>
              <p className="text-gray-700">
                Handle the desk work that keeps you from the jobsite—bids, permits, scheduling, invoices, and more.
              </p>
            </div>

            {/* Card 3 - Your Control */}
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">You stay in control</h3>
              <p className="text-gray-700">
                Review and approve everything before it goes out. We handle the heavy lifting, you make the final call.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What the Crew Can Do */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-[#1e3a5f] sm:text-5xl font-display">
              What the Crew can do
            </h2>
            <p className="mt-4 text-lg text-gray-600">Real help for the work that keeps you at the desk</p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Estimating */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                📐
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">Estimating</h3>
              <p className="mt-2 text-sm text-gray-600">Plan intake, trade split, takeoff summary, sub invites, quote comparison</p>
            </div>

            {/* Permits */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                🏛️
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">Permits</h3>
              <p className="mt-2 text-sm text-gray-600">Fill forms, print sets, submit, walk-in when needed, track status</p>
            </div>

            {/* Schedule */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                📆
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">Schedule</h3>
              <p className="mt-2 text-sm text-gray-600">Build or clean up schedule, long-lead tracking, weekly owner updates</p>
            </div>

            {/* Change Orders */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                🔁
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">Change Orders</h3>
              <p className="mt-2 text-sm text-gray-600">Track changes, price adjustments, client approvals, documentation</p>
            </div>

            {/* POs */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                📦
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">POs</h3>
              <p className="mt-2 text-sm text-gray-600">Purchase orders, quotes, delivery windows, receiving checklist</p>
            </div>

            {/* AR */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                💳
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">AR</h3>
              <p className="mt-2 text-sm text-gray-600">Pay apps, progress billing, collections emails and calls, invoice tracking</p>
            </div>

            {/* COIs */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                🛡️
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">COIs</h3>
              <p className="mt-2 text-sm text-gray-600">Certificate of insurance tracking, renewals, compliance verification</p>
            </div>

            {/* Lien Waivers */}
            <div className="rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e3a5f] text-2xl">
                🧾
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">Lien Waivers</h3>
              <p className="mt-2 text-sm text-gray-600">Conditional and unconditional waivers, sub tracking, compliance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Card and Money Tools */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left - Visual/Card */}
            <div>
              <div className="rounded-2xl bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] p-12 text-white shadow-2xl transform hover:scale-105 transition-transform">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-lg font-medium opacity-90">BACKER</div>
                    <div className="mt-8 text-3xl font-bold">Business Card</div>
                  </div>
                  <div className="text-4xl font-bold">●●</div>
                </div>
                <div className="mt-12 text-xl opacity-90">●●●● ●●●● ●●●● 4829</div>
                <div className="mt-8 flex justify-between">
                  <div>
                    <div className="text-sm opacity-75">CREW POINTS</div>
                    <div className="text-2xl font-bold">2,847</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm opacity-75">VALID THRU</div>
                    <div className="text-xl font-bold">12/27</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Features */}
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-[#1e3a5f] font-display">
                Card and money tools
              </h2>
              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#a3ff12]">
                      <svg className="h-5 w-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Business card that earns Crew Points</h3>
                    <p className="mt-1 text-gray-600">Spend on help from your card purchases</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#a3ff12]">
                      <svg className="h-5 w-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Checking and ACH</h3>
                    <p className="mt-1 text-gray-600">Pay subs and vendors the way you always have</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#a3ff12]">
                      <svg className="h-5 w-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Working capital line</h3>
                    <p className="mt-1 text-gray-600">For materials; payment plans for homeowners</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#a3ff12]">
                      <svg className="h-5 w-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Syncs to QuickBooks</h3>
                    <p className="mt-1 text-gray-600">No forced change to your bookkeeping</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Works With (Logos) */}
      <section className="border-y border-gray-200 bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Works with the tools you already use
          </h3>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-5 items-center justify-items-center">
            <div className="flex items-center justify-center px-4">
              <img
                src="https://cdn.brandfetch.io/idWrWLZ_I5/theme/dark/logo.svg"
                alt="QuickBooks"
                className="h-8 w-auto grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center px-4">
              <img
                src="https://cdn.brandfetch.io/id0h88k6yk/theme/dark/logo.svg"
                alt="Buildertrend"
                className="h-8 w-auto grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center px-4">
              <img
                src="https://cdn.brandfetch.io/idKzCy8NHg/theme/dark/logo.svg"
                alt="ServiceTitan"
                className="h-8 w-auto grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center px-4">
              <img
                src="https://cdn.brandfetch.io/idwKTGuytf/theme/dark/logo.svg"
                alt="Procore"
                className="h-8 w-auto grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center px-4">
              <img
                src="https://cdn.brandfetch.io/id6O2oGzv-/theme/dark/idncaAgFGT.svg"
                alt="Google Drive"
                className="h-8 w-auto grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Time-Back Calculator */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-[#1e3a5f] sm:text-5xl">
              Calculate your time back
            </h2>
            <p className="mt-4 text-lg text-gray-600">See how much time you could save each month</p>
          </div>

          <div className="mt-12 rounded-2xl bg-gray-50 p-8 md:p-12 border border-gray-200">
            <div className="space-y-8">
              {/* Admin Hours Input */}
              <div>
                <label htmlFor="adminHours" className="block text-sm font-semibold text-gray-900">
                  Admin hours per week
                </label>
                <div className="mt-2">
                  <input
                    type="range"
                    id="adminHours"
                    min="1"
                    max="40"
                    value={adminHours}
                    onChange={(e) => setAdminHours(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1e3a5f]"
                  />
                  <div className="mt-2 text-center text-2xl font-bold text-[#1e3a5f]">{adminHours} hours</div>
                </div>
              </div>

              {/* Hourly Value Input */}
              <div>
                <label htmlFor="hourlyValue" className="block text-sm font-semibold text-gray-900">
                  Your hourly value ($)
                </label>
                <div className="mt-2">
                  <input
                    type="range"
                    id="hourlyValue"
                    min="25"
                    max="200"
                    step="5"
                    value={hourlyValue}
                    onChange={(e) => setHourlyValue(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1e3a5f]"
                  />
                  <div className="mt-2 text-center text-2xl font-bold text-[#1e3a5f]">${hourlyValue}/hr</div>
                </div>
              </div>

              {/* Weekly Card Spend Input */}
              <div>
                <label htmlFor="weeklySpend" className="block text-sm font-semibold text-gray-900">
                  Weekly card spend ($)
                </label>
                <div className="mt-2">
                  <input
                    type="range"
                    id="weeklySpend"
                    min="500"
                    max="20000"
                    step="500"
                    value={weeklySpend}
                    onChange={(e) => setWeeklySpend(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1e3a5f]"
                  />
                  <div className="mt-2 text-center text-2xl font-bold text-[#1e3a5f]">${weeklySpend.toLocaleString()}/week</div>
                </div>
              </div>

              {/* Results */}
              <div className="mt-12 rounded-xl bg-[#1e3a5f] p-8 text-white">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="text-center">
                    <div className="text-sm font-medium opacity-80">Hours back per month</div>
                    <div className="mt-2 text-4xl font-bold">{hoursBackPerMonth.toFixed(1)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium opacity-80">Value to your business</div>
                    <div className="mt-2 text-4xl font-bold">${monthlyValue.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                  </div>
                </div>
                <p className="mt-6 text-center text-sm opacity-80">
                  Based on earning {(weeklySpend * 4.33 * 0.015).toLocaleString(undefined, {maximumFractionDigits: 0})} Crew Points per month
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-[#1e3a5f] sm:text-5xl">
              Plans and pricing
            </h2>
            <p className="mt-4 text-lg text-gray-600">Choose the plan that works for your business</p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Starter Plan */}
            <div className="rounded-2xl border-2 border-gray-200 bg-white p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900">Starter</h3>
              <p className="mt-2 text-sm text-gray-600">Free Card Plan</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-5xl font-bold tracking-tight text-gray-900">$0</span>
                <span className="text-sm font-semibold text-gray-600">/year</span>
              </p>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>1.5% in Crew Points on every purchase</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>Access to all Crew tasks at standard rates</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>Basic QuickBooks connection (receipts and job tags)</span>
                </li>
              </ul>
              <a
                href="#early-access"
                className="mt-8 block w-full rounded-md bg-gray-100 px-3 py-3 text-center text-sm font-semibold text-gray-900 hover:bg-gray-200 transition-colors"
              >
                Get started
              </a>
            </div>

            {/* Pro Contractor Plan */}
            <div className="rounded-2xl border-4 border-[#a3ff12] bg-white p-8 shadow-xl relative">
              <div className="absolute -top-5 left-0 right-0 flex justify-center">
                <span className="bg-[#a3ff12] text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                  POPULAR
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Pro Contractor</h3>
              <p className="mt-2 text-sm text-gray-600">Best for growing teams</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-5xl font-bold tracking-tight text-gray-900">$399</span>
                <span className="text-sm font-semibold text-gray-600">/year</span>
              </p>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>2% back in Crew Points at supply houses, 1% everywhere else</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>10% off Crew hourly rates</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>Faster turn-around on small jobs</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>Real person in chat/text</span>
                </li>
              </ul>
              <a
                href="#early-access"
                className="mt-8 block w-full rounded-md bg-[#1e3a5f] px-3 py-3 text-center text-sm font-semibold text-white hover:bg-[#152d4a] transition-colors"
              >
                Get started
              </a>
            </div>

            {/* Crew Partner Plan */}
            <div className="rounded-2xl border-2 border-gray-200 bg-white p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900">Crew Partner</h3>
              <p className="mt-2 text-sm text-gray-600">For established businesses</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-5xl font-bold tracking-tight text-gray-900">$4,800</span>
                <span className="text-sm font-semibold text-gray-600">/year</span>
              </p>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>3% back at partner suppliers, 1.5% elsewhere</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>Monthly estimating hours included</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>Top priority handling</span>
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-[#a3ff12]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span>Help setting up financing and payment plans</span>
                </li>
              </ul>
              <a
                href="#early-access"
                className="mt-8 block w-full rounded-md bg-gray-100 px-3 py-3 text-center text-sm font-semibold text-gray-900 hover:bg-gray-200 transition-colors"
              >
                Get started
              </a>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-gray-600">
            Note: Crew Points pay for work in the app. You can always top up with cash.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-[#1e3a5f] sm:text-5xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-16 space-y-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Do I have to use the card?</h3>
              <p className="mt-2 text-base text-gray-600">
                No. The card helps pay for help with points; cash top-up is always available.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Who does the work?</h3>
              <p className="mt-2 text-base text-gray-600">
                Real coordinators and estimators with AI tools; you approve.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Can you use AIA and my tools?</h3>
              <p className="mt-2 text-base text-gray-600">
                Yes.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Do you guarantee permits?</h3>
              <p className="mt-2 text-base text-gray-600">
                No, we handle the process and follow-ups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="early-access" className="bg-[#1e3a5f] py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Get your time back
            </h2>
            <p className="mt-6 text-xl text-gray-200">
              Join the waitlist and be among the first contractors to get Backer.
            </p>
          </div>

          <form onSubmit={handleEarlyAccess} className="mt-12 max-w-md mx-auto">
            <div className="flex flex-col gap-4 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 rounded-md border-0 px-4 py-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#a3ff12] sm:text-sm"
              />
              <button
                type="submit"
                className="rounded-md bg-[#a3ff12] px-8 py-4 text-base font-semibold text-gray-900 shadow-sm hover:bg-[#92e610] transition-colors"
              >
                Get Early Access
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-sm text-gray-300">
            No spam. Just updates on when Backer is ready for you.
          </p>
        </div>
      </section>

      {/* Proof of Pain Stats */}
      <section className="border-y border-gray-200 bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 text-center">
            <div>
              <p className="text-base text-gray-600">Bids for a decent job can take about <span className="font-bold text-[#1e3a5f]">two weeks end to end</span></p>
            </div>
            <div>
              <p className="text-base text-gray-600">Many townships still use <span className="font-bold text-[#1e3a5f]">paper and voicemail for permits</span></p>
            </div>
            <div>
              <p className="text-base text-gray-600">Most small teams rely on <span className="font-bold text-[#1e3a5f]">QuickBooks and spreadsheets</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <p className="text-center text-xs text-gray-500">
            © 2024 Backer. All rights reserved. Crew Points are promotional credits that can be applied toward services within the Backer app. Card issued by [Issuer Bank Name], Member FDIC, pursuant to a license from Visa U.S.A. Inc.
          </p>
        </div>
      </footer>
    </div>
  );
}
