import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import QRCode from 'qrcode';
import { CheckCircle2, Download, Lock, Printer, ShieldCheck } from 'lucide-react';
import type { Lang } from '../data/content';
import { DONATION_CAUSES, TRUST_INFO } from '../data/content';

interface DonationPortalProps {
  lang: Lang;
  selectedCauseId: string;
  onChangeCause: (causeId: string) => void;
}

interface DonationReceipt {
  receiptId: string;
  verificationHash: string;
  createdAt: string;
  donorName: string;
  email: string;
  phone: string;
  pan: string;
  address: string;
  causeId: string;
  causeLabelEn: string;
  causeLabelMr: string;
  frequency: 'one_time' | 'monthly';
  amount: number;
  paymentMethod: 'upi' | 'neft' | 'card';
  transactionRef: string;
  taxExemptionSection: string;
}

const PRESET_AMOUNTS = [1500, 5000, 7500, 11000];

export function DonationPortal({ lang, selectedCauseId, onChangeCause }: DonationPortalProps) {
  const [frequency, setFrequency] = useState<'one_time' | 'monthly'>('one_time');
  const [amount, setAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'neft' | 'card'>('upi');

  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pan, setPan] = useState('');
  const [address, setAddress] = useState('');
  const [transactionRef, setTransactionRef] = useState('');

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<DonationReceipt | null>(null);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  useEffect(() => {
    const matchedCause = DONATION_CAUSES.find((c) => c.id === selectedCauseId);
    if (matchedCause && !customAmount) {
      setAmount(matchedCause.amount);
    }
  }, [selectedCauseId, customAmount]);

  useEffect(() => {
    const validAmt = Number.isFinite(effectiveAmount) && effectiveAmount >= 100 ? Math.round(effectiveAmount) : 1500;
    const upiUri = `upi://pay?pa=${encodeURIComponent(TRUST_INFO.upiId)}&pn=${encodeURIComponent(
      'Ghoman Pratishthan Pune'
    )}&am=${validAmt}&cu=INR&tn=${encodeURIComponent(`Donation-${selectedCauseId}`)}`;

    QRCode.toDataURL(upiUri, {
      width: 196,
      margin: 1,
      color: {
        dark: '#1C1917',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [effectiveAmount, selectedCauseId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 100) {
      setError(
        lang === 'mr'
          ? 'कृपया किमान ₹१०० किंवा त्याहून अधिक रक्कम निवडा.'
          : 'Please enter a valid contribution amount of at least ₹100.'
      );
      return;
    }

    const cleanPan = pan.trim().toUpperCase();
    if (cleanPan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(cleanPan)) {
      setError(
        lang === 'mr'
          ? 'पॅन (PAN) क्रमांक अयोग्य आहे (उदा. ABCDE1234F).'
          : 'Invalid PAN format. Expected 10-character format e.g. ABCDE1234F.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName,
          email,
          phone,
          pan: cleanPan,
          address,
          causeId: selectedCauseId,
          frequency,
          amount: Math.round(effectiveAmount),
          paymentMethod,
          transactionRef,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Could not process donation.');
        return;
      }
      setReceipt(data.receipt);
    } catch {
      setError(
        lang === 'mr'
          ? 'सर्व्हरशी संपर्क होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.'
          : 'Network error while generating 80G receipt. Please retry.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadReceiptText = () => {
    if (!receipt) return;
    const text = [
      '============================================================',
      'SHRADDHEY SHIVAJIRAO RAMCHANDRA GHOMAN PRATISHTHAN, PUNE',
      'Reg. No. E/9344 (Bombay Public Charitable Trust Act 1950)',
      'PAN: ABITS7624M | 80G Form 10AC (30/07/2025) | 12A (28/04/2025)',
      'Address: Swati Building, Kondhwa Budruk, Pune - 411048',
      '============================================================',
      `OFFICIAL 80G DONATION RECEIPT`,
      `Receipt ID       : ${receipt.receiptId}`,
      `Date             : ${new Date(receipt.createdAt).toLocaleString('en-IN')}`,
      `Donor Name       : ${receipt.donorName}`,
      `Email / Phone    : ${receipt.email} / ${receipt.phone}`,
      `Donor PAN        : ${receipt.pan}`,
      `Address          : ${receipt.address}`,
      `Initiative       : ${receipt.causeLabelEn}`,
      `Frequency        : ${receipt.frequency === 'monthly' ? 'Monthly Sustainer' : 'One-Time'}`,
      `Amount (INR)     : Rs. ${receipt.amount.toLocaleString('en-IN')}/-`,
      `Payment Method   : ${receipt.paymentMethod.toUpperCase()}`,
      `Transaction Ref  : ${receipt.transactionRef}`,
      `Verification SHA : ${receipt.verificationHash}`,
      '------------------------------------------------------------',
      `Tax Exemption: Eligible under ${receipt.taxExemptionSection}`,
      'Thank you for empowering women, children, and communities.',
      '============================================================',
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${receipt.receiptId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="donate" className="py-14 sm:py-16 lg:py-24 bg-[#FAF8F4] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-12 no-print">
          <p className="text-xs font-medium tracking-widest uppercase text-[#6B1D24] mb-2">
            {lang === 'mr' ? '०५ / सुरक्षित देणगी पोर्टल (८०G आयकर सवलत)' : '05 / Secure Donation Portal (80G Tax Exempt)'}
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-stone-900 mb-3">
            {lang === 'mr'
              ? 'आपल्या सहकार्याने घडेल सक्षम, स्वावलंबी समाज'
              : 'Support Dignified Self-Reliance With Verified 80G Receipts'}
          </h2>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            {lang === 'mr'
              ? 'प्रतिष्ठानला दिलेली प्रत्येक देणगी आयकर कायदा कलम ८०G (फॉर्म १०AC) अंतर्गत करसवलतीस पात्र आहे. देणगी नोंदणीनंतर तात्काळ अधिकृत ८०G पावती डाउनलोड करता येते.'
              : 'Every contribution directly funds free medical camps, children’s education, and women’s tailoring kits. All donations qualify for 50% tax deduction under Section 80G with instant verifiable receipts.'}
          </p>
        </div>

        {receipt ? (
          /* Official Printable 80G Receipt View */
          <div className="max-w-3xl mx-auto">
            <div
              id="printable-receipt"
              className="bg-white border border-stone-300 rounded-lg p-5 sm:p-10 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-stone-200">
                <div>
                  <div className="flex items-center gap-2 text-[#14532D] text-xs font-semibold uppercase tracking-wider mb-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{lang === 'mr' ? 'अधिकृत ८०G देणगी पावती' : 'Official Verified 80G Donation Receipt'}</span>
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-stone-900">
                    {TRUST_INFO.fullName[lang]}
                  </h3>
                  <p className="text-xs text-stone-600 mt-1">{TRUST_INFO.address[lang]}</p>
                  <p className="font-mono text-xs text-stone-600 mt-1 tabular-nums break-words">
                    Reg. No. E/9344 · PAN: {TRUST_INFO.pan} · 80G {TRUST_INFO.sec80G}
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <p className="text-xs uppercase tracking-wider text-stone-500">
                    {lang === 'mr' ? 'पावती क्रमांक' : 'Receipt Number'}
                  </p>
                  <p className="font-mono text-base font-semibold text-[#6B1D24] tabular-nums">
                    {receipt.receiptId}
                  </p>
                  <p className="font-mono text-xs text-stone-500 mt-1 tabular-nums">
                    {new Date(receipt.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-stone-500">
                    {lang === 'mr' ? 'देणगीदाराचे नाव' : 'Donor Name'}
                  </dt>
                  <dd className="font-semibold text-stone-900 mt-0.5 break-words">{receipt.donorName}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-stone-500">
                    {lang === 'mr' ? 'देणगी रक्कम' : 'Contribution Amount'}
                  </dt>
                  <dd className="font-mono text-xl font-semibold text-[#6B1D24] mt-0.5 tabular-nums">
                    ₹{receipt.amount.toLocaleString('en-IN')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-stone-500">
                    {lang === 'mr' ? 'प्रकल्प / हेतू' : 'Allocated Initiative'}
                  </dt>
                  <dd className="font-medium text-stone-900 mt-0.5">
                    {lang === 'mr' ? receipt.causeLabelMr : receipt.causeLabelEn}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-stone-500">
                    {lang === 'mr' ? 'पॅन क्रमांक (८०G)' : 'Donor PAN (80G)'}
                  </dt>
                  <dd className="font-mono text-stone-900 mt-0.5">{receipt.pan}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-stone-500">
                    {lang === 'mr' ? 'पेमेंट संदर्भ क्रमांक' : 'Payment Reference'}
                  </dt>
                  <dd className="font-mono text-stone-900 mt-0.5 break-all">
                    {receipt.paymentMethod.toUpperCase()} · {receipt.transactionRef}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-stone-500">
                    {lang === 'mr' ? 'सत्यापन कोड' : 'Verification Digest'}
                  </dt>
                  <dd className="font-mono text-xs text-stone-700 mt-0.5 break-all">{receipt.verificationHash}</dd>
                </div>
              </dl>

              <div className="bg-[#FAF8F4] border border-stone-200 rounded-md p-4 text-xs text-stone-700 leading-relaxed">
                {lang === 'mr'
                  ? 'ही देणगी प्राप्तिकर कायदा १९६१ कलम ८०G (फॉर्म १०AC दि. ३०/०७/२०२५) आणि १२A (दि. २८/०४/२०२५) अंतर्गत आयकर सवलतीस पात्र आहे. आपल्या सहकार्याबद्दल मनःपूर्वक आभार!'
                  : `Certified eligible for deduction under ${receipt.taxExemptionSection}. Issued digitally by Shraddhey Shivajirao Ramchandra Ghoman Pratishthan, Pune.`}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 no-print">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] bg-[#6B1D24] hover:bg-[#4F1419] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{lang === 'mr' ? 'पावती प्रिंट / PDF सेव्ह करा' : 'Print / Save PDF Receipt'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadReceiptText}
                    className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] bg-[#F2EDE4] hover:bg-[#E7DFD1] text-stone-900 text-sm font-medium rounded-md border border-stone-300 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'mr' ? 'पावती डाउनलोड करा' : 'Download Receipt'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setTransactionRef('');
                  }}
                  className="min-h-[44px] text-sm font-medium text-[#6B1D24] hover:underline cursor-pointer"
                >
                  {lang === 'mr' ? 'आणखी एक देणगी द्या' : 'Make Another Contribution'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Two-Column Secure Donation Workflow */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Form (7 cols) */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-white border border-stone-200 rounded-lg p-5 sm:p-8 space-y-6"
            >
              {/* Step 1: Cause Selection */}
              <div>
                <label className="block text-sm font-semibold text-stone-900 mb-3">
                  {lang === 'mr' ? '१. देणगीचा प्रकल्प निवडा' : '1. Select Initiative to Support'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DONATION_CAUSES.map((cause) => {
                    const active = selectedCauseId === cause.id;
                    return (
                      <button
                        key={cause.id}
                        type="button"
                        onClick={() => {
                          onChangeCause(cause.id);
                          setCustomAmount('');
                        }}
                        className={`text-left p-4 min-h-[64px] rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#6B1D24] bg-[#FAF8F4]'
                            : 'border-stone-200 hover:border-stone-300 bg-white'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2 mb-1">
                          <span className="text-sm font-semibold text-stone-900">{cause.title[lang]}</span>
                          <span className="font-mono text-xs font-semibold text-[#6B1D24] tabular-nums shrink-0">
                            ₹{cause.amount.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 leading-snug">{cause.desc[lang]}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Frequency & Amount */}
              <div className="pt-4 border-t border-stone-200">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <label className="text-sm font-semibold text-stone-900">
                    {lang === 'mr' ? '२. देणगी रक्कम व प्रकार' : '2. Contribution Frequency & Amount'}
                  </label>
                  <div className="inline-flex p-0.5 bg-[#F2EDE4] rounded-md">
                    <button
                      type="button"
                      onClick={() => setFrequency('one_time')}
                      className={`min-h-[38px] px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                        frequency === 'one_time' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
                      }`}
                    >
                      {lang === 'mr' ? 'एकदाच' : 'One-Time'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`min-h-[38px] px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                        frequency === 'monthly' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
                      }`}
                    >
                      {lang === 'mr' ? 'मासिक संकल्प' : 'Monthly'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
                  {PRESET_AMOUNTS.map((preset) => {
                    const isSelected = !customAmount && amount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setAmount(preset);
                          setCustomAmount('');
                        }}
                        className={`min-h-[44px] py-2.5 px-3 font-mono text-sm font-semibold rounded-md border transition-colors tabular-nums cursor-pointer ${
                          isSelected
                            ? 'bg-[#6B1D24] text-white border-[#6B1D24]'
                            : 'bg-white text-stone-800 border-stone-300 hover:border-stone-400'
                        }`}
                      >
                        ₹{preset.toLocaleString('en-IN')}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label htmlFor="custom-amount" className="sr-only">
                    {lang === 'mr' ? 'इतर रक्कम' : 'Custom Amount'}
                  </label>
                  <input
                    id="custom-amount"
                    type="number"
                    inputMode="numeric"
                    min={100}
                    step={50}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder={
                      lang === 'mr'
                        ? 'किंवा इतर रक्कम प्रविष्ट करा (किमान ₹१००)'
                        : 'Or enter custom amount in INR (min ₹100)'
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24] tabular-nums"
                  />
                </div>
              </div>

              {/* Step 3: Donor Information for 80G Compliance */}
              <div className="pt-4 border-t border-stone-200 space-y-4">
                <p className="text-sm font-semibold text-stone-900">
                  {lang === 'mr' ? '३. ८०G पावतीसाठी देणगीदार तपशील' : '3. Donor Details (For 80G Form 10BE Receipt)'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="donor-name" className="block text-xs font-medium text-stone-700 mb-1">
                      {lang === 'mr' ? 'पूर्ण नाव *' : 'Full Name *'}
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder={lang === 'mr' ? 'उदा. श्री. राजेंद्र कुलकर्णी' : 'e.g. Rajendra Kulkarni'}
                      className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24]"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-email" className="block text-xs font-medium text-stone-700 mb-1">
                      {lang === 'mr' ? 'ई-मेल *' : 'Email Address *'}
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24]"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-phone" className="block text-xs font-medium text-stone-700 mb-1">
                      {lang === 'mr' ? 'मोबाईल क्रमांक *' : 'Mobile Number *'}
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-pan" className="block text-xs font-medium text-stone-700 mb-1">
                      {lang === 'mr' ? 'पॅन क्रमांक (८०G करसवलतीसाठी)' : 'PAN Number (for 80G tax benefit)'}
                    </label>
                    <input
                      id="donor-pan"
                      type="text"
                      maxLength={10}
                      value={pan}
                      onChange={(e) => setPan(e.target.value.toUpperCase())}
                      placeholder="ABCDE1234F"
                      className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm font-mono uppercase border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="donor-address" className="block text-xs font-medium text-stone-700 mb-1">
                    {lang === 'mr' ? 'शहर / पत्ता' : 'City / Address'}
                  </label>
                  <input
                    id="donor-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={lang === 'mr' ? 'पुणे, महाराष्ट्र' : 'Pune, Maharashtra'}
                    className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24]"
                  />
                </div>
              </div>

              {/* Step 4: Payment Mode */}
              <div className="pt-4 border-t border-stone-200 space-y-4">
                <p className="text-sm font-semibold text-stone-900">
                  {lang === 'mr' ? '४. देणगी माध्यम निवडा' : '4. Select Payment Method'}
                </p>

                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F2EDE4] rounded-md">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`min-h-[42px] py-2 px-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                      paymentMethod === 'upi' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-700'
                    }`}
                  >
                    {lang === 'mr' ? 'UPI / QR' : 'UPI / QR'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('neft')}
                    className={`min-h-[42px] py-2 px-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                      paymentMethod === 'neft' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-700'
                    }`}
                  >
                    {lang === 'mr' ? 'NEFT / बँक' : 'Bank NEFT'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`min-h-[42px] py-2 px-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                      paymentMethod === 'card' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-700'
                    }`}
                  >
                    {lang === 'mr' ? 'कार्ड / इतर' : 'Card / Pledge'}
                  </button>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="bg-[#FAF8F4] border border-stone-200 rounded-md p-4 flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
                    {qrDataUrl && (
                      <div className="bg-white p-2 border border-stone-200 rounded-md shrink-0">
                        <img src={qrDataUrl} alt="UPI Payment QR Code" className="w-36 h-36" />
                      </div>
                    )}
                    <div className="space-y-2 text-xs text-stone-700 flex-1 w-full">
                      <p className="font-semibold text-sm text-stone-900">
                        {lang === 'mr'
                          ? `₹${(Number.isFinite(effectiveAmount) ? effectiveAmount : 0).toLocaleString('en-IN')} साठी त्वरित UPI QR`
                          : `Instant UPI QR for ₹${(Number.isFinite(effectiveAmount) ? effectiveAmount : 0).toLocaleString('en-IN')}`}
                      </p>
                      <p className="break-all">
                        {lang === 'mr' ? 'UPI आयडी: ' : 'Verified Trust UPI ID: '}
                        <span className="font-mono font-semibold text-[#6B1D24]">{TRUST_INFO.upiId}</span>
                      </p>
                      <p className="text-stone-600">
                        {lang === 'mr'
                          ? 'GPay, PhonePe किंवा Paytm वरून स्कॅन करून पेमेंट पूर्ण करा आणि खाली UTR क्रमांक नोंदवा (किंवा थेट पावती तयार करा).'
                          : 'Scan with any UPI app, then enter your UTR/Transaction ID below to issue your 80G receipt.'}
                      </p>
                      <input
                        type="text"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                        placeholder={
                          lang === 'mr'
                            ? 'UTR / व्यवहार क्रमांक (ऐच्छिक)'
                            : 'UPI UTR / Reference No. (optional)'
                        }
                        className="w-full min-h-[42px] px-3 py-2 text-base sm:text-xs font-mono bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24]"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'neft' && (
                  <div className="bg-[#FAF8F4] border border-stone-200 rounded-md p-4 space-y-3 text-xs text-stone-700">
                    <p className="font-semibold text-sm text-stone-900">
                      {lang === 'mr' ? 'थेट बँक ट्रान्सफर (NEFT / RTGS / IMPS)' : 'Direct Trust Bank Transfer Details'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs bg-white p-3 rounded border border-stone-200">
                      <div>
                        <span className="text-stone-500 block">Account Name</span>
                        <span className="font-semibold text-stone-900">Shraddhey S. R. Ghoman Pratishthan</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block">Trust Reg. / PAN</span>
                        <span className="font-semibold text-stone-900">E/9344 · {TRUST_INFO.pan}</span>
                      </div>
                    </div>
                    <p className="text-stone-600">
                      {lang === 'mr'
                        ? `बँक खात्याचा तपशील व पावतीसाठी कृपया ${TRUST_INFO.email} वर संपर्क साधा किंवा खालील UTR क्रमांक नोंदवून पावती मिळवा.`
                        : `Submit your NEFT/IMPS UTR reference below or write to ${TRUST_INFO.email} for direct bank coordinates.`}
                    </p>
                    <input
                      type="text"
                      value={transactionRef}
                      onChange={(e) => setTransactionRef(e.target.value)}
                      placeholder={lang === 'mr' ? 'NEFT / IMPS संदर्भ क्रमांक' : 'NEFT / IMPS UTR Reference'}
                      className="w-full min-h-[42px] px-3 py-2 text-base sm:text-xs font-mono bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#6B1D24]"
                    />
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="bg-[#FAF8F4] border border-stone-200 rounded-md p-4 space-y-2 text-xs text-stone-700">
                    <p className="font-semibold text-sm text-stone-900">
                      {lang === 'mr' ? 'ऑनलाइन देणगी नोंदणी व पावती' : 'Verified Digital Pledge & Instant 80G Confirmation'}
                    </p>
                    <p className="text-stone-600 leading-relaxed">
                      {lang === 'mr'
                        ? 'तुमची सुरक्षित देणगी नोंदणी पूर्ण करा; प्रतिष्ठानचे विश्वस्त व लेखा विभाग तुमच्या ई-मेलवर कार्ड पेमेंट लिंक आणि अधिकृत ८०G पावती पाठवतील.'
                        : 'Confirm your secure contribution pledge below to receive an immediate provisional 80G receipt and verified payment link on your email.'}
                    </p>
                  </div>
                )}
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs font-medium rounded-md"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] py-3.5 px-4 bg-[#6B1D24] hover:bg-[#4F1419] disabled:opacity-60 text-white text-sm font-semibold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 shrink-0" />
                <span>
                  {submitting
                    ? lang === 'mr'
                      ? 'प्रक्रिया सुरू आहे...'
                      : 'Generating 80G Receipt...'
                    : lang === 'mr'
                    ? `₹${(Number.isFinite(effectiveAmount) ? effectiveAmount : 0).toLocaleString('en-IN')} देणगी नोंदवा व पावती मिळवा`
                    : `Complete ₹${(Number.isFinite(effectiveAmount) ? effectiveAmount : 0).toLocaleString('en-IN')} Donation & Get 80G Receipt`}
                </span>
              </button>
            </form>

            {/* Right Trust & Transparency Sidebar (5 cols) */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-[#F2EDE4] border border-stone-200 rounded-lg p-5 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5 text-[#14532D]">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <h3 className="font-editorial text-xl font-semibold text-stone-900">
                    {lang === 'mr' ? '१००% पारदर्शक व करसवलत पात्र' : 'Verified Tax-Exempt Governance'}
                  </h3>
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {lang === 'mr'
                    ? 'श्रद्धेय शिवाजीराव रामचंद्र घोमण प्रतिष्ठान ही निस्पृह वृत्तीने, कोणताही व्यावसायिक नफा न मानता केवळ समाज जडणघडणीसाठी कार्य करणारी नोंदणीकृत संस्था आहे.'
                    : 'Every rupee is audited and deployed directly into grassroots education, free healthcare camps, and women’s vocational kits across Pune’s underserved settlements.'}
                </p>

                <dl className="divide-y divide-stone-300/70 border-t border-stone-300/70 text-xs pt-2 tabular-nums">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-600">{lang === 'mr' ? 'नोंदणी क्रमांक' : 'Trust Reg. No.'}</dt>
                    <dd className="font-mono font-semibold text-stone-900 text-right">E/9344 (18/01/2024)</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-600">{lang === 'mr' ? 'आयकर ८०G प्रमाणपत्र' : '80G Certificate'}</dt>
                    <dd className="font-mono font-semibold text-stone-900 text-right">{TRUST_INFO.sec80G}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-600">{lang === 'mr' ? 'आयकर १२A प्रमाणपत्र' : '12A Certificate'}</dt>
                    <dd className="font-mono font-semibold text-stone-900 text-right">{TRUST_INFO.sec12A}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-600">{lang === 'mr' ? 'नीती आयोग दर्पण आयडी' : 'NGO Darpan ID'}</dt>
                    <dd className="font-mono font-semibold text-stone-900 text-right">{TRUST_INFO.darpanId}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-600">{lang === 'mr' ? 'संस्थेचा पॅन (PAN)' : 'Trust PAN'}</dt>
                    <dd className="font-mono font-semibold text-stone-900 text-right">{TRUST_INFO.pan}</dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-stone-200 rounded-lg p-5 sm:p-6">
                <h4 className="font-editorial text-lg font-semibold text-stone-900 mb-3">
                  {lang === 'mr' ? 'तुमच्या मदतीचा थेट उपयोग' : 'What Your Support Directly Enables'}
                </h4>
                <ul className="space-y-3 text-sm text-stone-700">
                  <li className="flex justify-between gap-4 pb-2.5 border-b border-stone-100">
                    <span>{lang === 'mr' ? 'क्रीडांगण बालविकास व अभ्यासिका साहित्य (१ वर्ष)' : '1 Child’s Kreedangan & Study Materials (1 Yr)'}</span>
                    <span className="font-mono font-semibold text-[#6B1D24] shrink-0 tabular-nums">₹1,500</span>
                  </li>
                  <li className="flex justify-between gap-4 pb-2.5 border-b border-stone-100">
                    <span>{lang === 'mr' ? 'महिला शिलाई यंत्र व स्वावलंबन किट' : 'Women’s Sewing Machine & Starter Kit'}</span>
                    <span className="font-mono font-semibold text-[#6B1D24] shrink-0 tabular-nums">₹7,500</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>{lang === 'mr' ? 'संपूर्ण वस्ती आरोग्य व नेत्रतपासणी शिबिर' : 'Full Settlement Health & Eye Camp (100+ Residents)'}</span>
                    <span className="font-mono font-semibold text-[#6B1D24] shrink-0 tabular-nums">₹11,000</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
