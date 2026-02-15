
import React from 'react';

const PrivacyTerms: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-8">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
          <p>Last updated: October 2024</p>
          <p>Welcome to Uttsava. We are committed to protecting your personal information and your right to privacy.</p>
          <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, or otherwise when you contact us.</p>
          <h2 className="text-xl font-bold text-slate-900">2. How We Use Your Information</h2>
          <p>We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
          <h2 className="text-xl font-bold text-slate-900">3. Community Guidelines</h2>
          <p>As a community platform, we expect all users to treat each other with respect. Harassment, hate speech, or inappropriate content will not be tolerated and may lead to account suspension.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyTerms;
