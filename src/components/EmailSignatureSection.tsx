import React, { useState } from 'react';

const EmailSignatureSection: React.FC<{ focusMode: boolean; activeSection: string }> = ({ focusMode, activeSection }) => {
  const [copied, setCopied] = useState(false);

  const emailSignatureHTML = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.5; color: #333; border-left: 3px solid #14b8a6; padding-left: 16px; padding-top: 8px; padding-bottom: 8px; max-width: 600px;">
  <div style="font-size: 16px; font-weight: 600; color: #000; margin-bottom: 4px;">Rym Manuel Diestro</div>
  <div style="color: #14b8a6; font-size: 13px; margin-bottom: 8px;">Student | Developer | Designer</div>
  <div style="height: 1px; background-color: #e0e0e0; margin: 8px 0;"></div>
  <div style="font-size: 12px; color: #666; margin-top: 8px;">
    <div><a href="mailto:rymdiestro@gmail.com" style="color: #14b8a6; text-decoration: none;">rymdiestro@gmail.com</a></div>
    <div><a href="https://www.linkedin.com/in/rym-manuel-diestro-9189663a0/" style="color: #14b8a6; text-decoration: none;">linkedin.com/in/rym-manuel-diestro</a></div>
  </div>
</div>
  `.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(emailSignatureHTML);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="email-signature"
      className={`py-20 bg-gradient-to-br from-slate-50 to-teal-50 transition-opacity duration-500 ${
        focusMode && activeSection !== 'email-signature' ? 'opacity-20' : 'opacity-100'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Email Signature</h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Use this professional email signature for your communications
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Signature Preview */}
          <div className="bg-white rounded-2xl border-2 border-stone-200 p-8 mb-6">
            <div className="text-sm text-slate-500 mb-4 font-medium">Preview:</div>
            <div style={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
              fontSize: '14px',
              lineHeight: '1.5',
              color: '#333',
              borderLeft: '3px solid #14b8a6',
              paddingLeft: '16px',
              paddingTop: '8px',
              paddingBottom: '8px',
            }}>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#000', marginBottom: '4px' }}>
                Rym Manuel Diestro
              </div>
              <div style={{ color: '#14b8a6', fontSize: '13px', marginBottom: '8px' }}>
                Student | Developer | Designer
              </div>
              <div style={{ height: '1px', backgroundColor: '#e0e0e0', margin: '8px 0' }}></div>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                <div><a href="mailto:rymdiestro@gmail.com" style={{ color: '#14b8a6', textDecoration: 'none' }}>rymdiestro@gmail.com</a></div>
                <div><a href="https://www.linkedin.com/in/rym-manuel-diestro-9189663a0/" style={{ color: '#14b8a6', textDecoration: 'none' }}>linkedin.com/in/rym-manuel-diestro</a></div>
              </div>
            </div>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className={`w-full py-3 px-6 rounded-xl font-medium transition-all duration-300 ${
              copied
                ? 'bg-emerald-500 text-white'
                : 'bg-teal-500 text-white hover:bg-teal-600 shadow-lg shadow-teal-500/30'
            }`}
          >
            {copied ? '✓ Copied to Clipboard' : 'Copy Signature HTML'}
          </button>

          {/* Instructions */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-semibold text-blue-900 mb-3">How to Use:</h3>
            <ol className="list-decimal list-inside space-y-2 text-blue-800 text-sm">
              <li>Click the "Copy Signature HTML" button above</li>
              <li>Open your email client (Gmail, Outlook, Thunderbird, etc.)</li>
              <li>Go to Settings → Signature</li>
              <li>Paste the HTML code and save</li>
              <li>Your signature will appear on all new emails</li>
            </ol>
          </div>

          {/* Alternative Text-only Version */}
          <div className="mt-8 bg-stone-50 border border-stone-200 rounded-xl p-6">
            <h3 className="font-semibold text-slate-800 mb-3">Text-only Alternative:</h3>
            <div className="bg-white rounded-lg p-4 text-xs text-slate-600 font-mono border border-stone-200 overflow-x-auto">
              <div>Rym Manuel Diestro</div>
              <div>Student | Developer | Designer</div>
              <div className="mt-2">rymdiestro@gmail.com</div>
              <div>linkedin.com/in/rym-manuel-diestro</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmailSignatureSection;
