import React, { useState } from 'react';
import {
  CreditCard,
  Droplet,
  Home,
  Car,
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Phone,
  HelpCircle,
  ExternalLink,
  DollarSign,
  Receipt
} from 'lucide-react';

export default function PaymentsPage({ onOpenChat }) {
  const [activeTab, setActiveTab] = useState('water');
  const [accountNumber, setAccountNumber] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleLookup = (e) => {
    e.preventDefault();
    if (!accountNumber.trim()) return;

    setIsProcessing(true);
    setPaymentSuccess(false);

    setTimeout(() => {
      setIsProcessing(false);
      if (activeTab === 'water') {
        setLookupResult({
          type: 'Water & Sewer Utility Bill',
          serviceAddress: '7214 W. Greenfield Ave, West Allis, WI',
          billingPeriod: 'Q1 2026 (Jan - Mar)',
          amountDue: '$142.50',
          dueDate: 'April 20, 2026',
          status: 'Current Balance Due'
        });
      } else if (activeTab === 'tax') {
        setLookupResult({
          type: 'Real Estate Property Tax',
          serviceAddress: '1945 S. 76th St, West Allis, WI (Parcel #441-0291-000)',
          billingPeriod: '2025/2026 Tax Year - Installment #2',
          amountDue: '$1,280.00',
          dueDate: 'March 31, 2026',
          status: 'Installment Eligible'
        });
      } else if (activeTab === 'parking') {
        setLookupResult({
          type: 'Municipal Parking Citation',
          serviceAddress: 'Citation #WA-2026-9814 • License: ABC-1234 (WI)',
          billingPeriod: 'Violation: Overnight Parking Without Valid Permit (2 AM - 6 AM)',
          amountDue: '$25.00',
          dueDate: 'Due within 14 days of issuance',
          status: 'Pending Payment'
        });
      }
    }, 600);
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 1000);
  };

  return (
    <div className="font-sans text-slate-800">
      
      {/* Page Title Banner (Apptegy Municipal Style) */}
      <section className="bg-[#f7f9fa] border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
              City of West Allis Treasury & Utilities
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-[#113b4c] mt-1">
              Online Payments & Billing Portal
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Pay municipal water & sewer utility bills, real estate property tax installments, and parking citations securely online 24/7.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("How do I pay my water bill or sign up for autopay?")}
            className="px-4 py-2.5 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 self-start md:self-auto shadow-sm"
          >
            <span>Ask City Assistant</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

        {/* Payment Category Tabs */}
        <div className="flex border-b border-gray-200 space-x-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => { setActiveTab('water'); setLookupResult(null); setPaymentSuccess(false); setAccountNumber('WA-784920'); }}
            className={`px-5 py-3 text-xs sm:text-sm font-bold border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'water'
                ? 'border-[#113b4c] text-[#113b4c] bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-gray-50'
            }`}
          >
            <Droplet className="w-4 h-4 text-blue-600" />
            <span>Water & Sewer Utility Bill</span>
          </button>

          <button
            onClick={() => { setActiveTab('tax'); setLookupResult(null); setPaymentSuccess(false); setAccountNumber('441-0291-000'); }}
            className={`px-5 py-3 text-xs sm:text-sm font-bold border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'tax'
                ? 'border-[#113b4c] text-[#113b4c] bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-gray-50'
            }`}
          >
            <Home className="w-4 h-4 text-[#21a179]" />
            <span>Real Estate Property Taxes</span>
          </button>

          <button
            onClick={() => { setActiveTab('parking'); setLookupResult(null); setPaymentSuccess(false); setAccountNumber('WA-2026-9814'); }}
            className={`px-5 py-3 text-xs sm:text-sm font-bold border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'parking'
                ? 'border-[#113b4c] text-[#113b4c] bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-gray-50'
            }`}
          >
            <Car className="w-4 h-4 text-[#e86a33]" />
            <span>Parking Tickets & Citations</span>
          </button>
        </div>

        {/* Main Interactive Lookup & Payment Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Interactive Account Lookup Form */}
          <div className="lg:col-span-7 bg-white border border-gray-200 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-lg font-bold text-[#113b4c] font-serif">
                {activeTab === 'water' ? 'Water Utility Bill Lookup' :
                 activeTab === 'tax' ? 'Property Tax Parcel Search' : 'Citation Payment Lookup'}
              </h2>
              <span className="text-xs text-slate-500 flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-[#21a179]" />
                <span>256-Bit SSL Encrypted</span>
              </span>
            </div>

            <form onSubmit={handleLookup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {activeTab === 'water' ? 'Utility Account Number or Service Address' :
                   activeTab === 'tax' ? '10-Digit Parcel Identification Number (PIN) or Address' :
                   'Citation Number or License Plate Number'}
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder={
                    activeTab === 'water' ? 'e.g. WA-784920 or 7214 W Greenfield Ave' :
                    activeTab === 'tax' ? 'e.g. 441-0291-000 or 1945 S 76th St' :
                    'e.g. WA-2026-9814 or ABC-1234'
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-300 focus:border-[#113b4c] rounded text-sm text-slate-900 focus:outline-none focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isProcessing || !accountNumber.trim()}
                className="w-full py-3 bg-[#113b4c] hover:bg-[#1c4f64] disabled:opacity-40 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-2"
              >
                {isProcessing ? <span>Locating Account Records...</span> : <span>Search Account & Retrieve Balance</span>}
              </button>
            </form>

            {/* Lookup Result & Payment Simulator */}
            {lookupResult && !paymentSuccess && (
              <div className="bg-[#f7f9fa] border border-[#21a179] p-5 space-y-4 animate-fade-in">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#21a179]">
                    Record Found • {lookupResult.type}
                  </span>
                  <span className="text-lg font-black text-[#113b4c] font-mono">
                    {lookupResult.amountDue}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-700">
                  <p><strong className="text-slate-900">Account / Location:</strong> {lookupResult.serviceAddress}</p>
                  <p><strong className="text-slate-900">Period:</strong> {lookupResult.billingPeriod}</p>
                  <p><strong className="text-slate-900">Due Date:</strong> {lookupResult.dueDate}</p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={handleSimulatePayment}
                    className="flex-1 py-2.5 bg-[#e86a33] hover:bg-[#c8531f] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pay Now ({lookupResult.amountDue})</span>
                  </button>
                  <button
                    onClick={() => onOpenChat(`Help me understand my ${lookupResult.type} charges`)}
                    className="px-4 py-2.5 bg-white border border-gray-300 hover:bg-gray-100 text-slate-700 rounded text-xs font-semibold"
                  >
                    Ask Question
                  </button>
                </div>
              </div>
            )}

            {/* Payment Success Receipt */}
            {paymentSuccess && (
              <div className="bg-emerald-50 border border-[#21a179] p-6 text-center space-y-3 animate-fade-in">
                <div className="w-12 h-12 bg-emerald-100 text-[#21a179] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-emerald-900 font-serif">
                  Payment Processed Successfully!
                </h3>
                <p className="text-xs text-emerald-800 font-mono">
                  Confirmation ID: #WA-PAY-2026-88192 • Date: {new Date().toLocaleDateString()}
                </p>
                <p className="text-xs text-slate-600">
                  A digital receipt has been recorded with the City of West Allis Treasurer's Office.
                </p>
                <button
                  onClick={() => setPaymentSuccess(false)}
                  className="px-4 py-2 bg-[#113b4c] text-white rounded text-xs font-bold"
                >
                  Make Another Payment
                </button>
              </div>
            )}

          </div>

          {/* Right: Payment Instructions, Hours & Autopay */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-200 p-6 space-y-4">
              <h3 className="text-base font-bold text-[#113b4c] font-serif flex items-center space-x-2">
                <Receipt className="w-5 h-5 text-[#113b4c]" />
                <span>Accepted Payment Methods</span>
              </h3>

              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#21a179] mt-0.5 flex-shrink-0" />
                  <span><strong>Online Credit/Debit Card:</strong> Visa, MasterCard, Discover, Amex.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#21a179] mt-0.5 flex-shrink-0" />
                  <span><strong>ACH Electronic Check:</strong> Zero processing fee when linking your bank account.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#21a179] mt-0.5 flex-shrink-0" />
                  <span><strong>In-Person Cashier:</strong> City Hall Room 102 (Mon - Fri: 8:00 AM - 5:00 PM).</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#21a179] mt-0.5 flex-shrink-0" />
                  <span><strong>24/7 Drop Box:</strong> Located outside the main entrance of City Hall (7525 W. Greenfield Ave).</span>
                </li>
              </ul>

              <div className="pt-2 border-t border-gray-100">
                <button
                  onClick={() => onOpenChat("How do I sign up for quarterly water bill Autopay?")}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-[#113b4c] font-bold rounded text-xs transition-colors flex items-center justify-center space-x-1.5"
                >
                  <span>Enroll in Fee-Free Autopay</span>
                </button>
              </div>
            </div>

            <div className="bg-[#113b4c] text-white p-6 space-y-3">
              <h3 className="text-xs font-bold text-[#e86a33] uppercase tracking-widest">
                Need Billing Help?
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Water Utility billing questions: <strong>(414) 302-8245</strong><br />
                Property Tax collections: <strong>(414) 302-8250</strong>
              </p>
              <button
                onClick={() => onOpenChat("Why is my water bill higher than usual this quarter?")}
                className="text-xs font-semibold text-[#11ebd5] hover:underline flex items-center space-x-1 pt-1"
              >
                <span>Troubleshoot High Water Bill with AI</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
