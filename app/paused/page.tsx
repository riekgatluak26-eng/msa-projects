import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website Decommissioned',
  description: 'This website is no longer available.',
  robots: { index: false, follow: false }, // Keeps it out of Google
};

export default function PausedPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 font-sans text-gray-800">
      
      <div className="max-w-md w-full bg-white border border-gray-300 rounded-lg p-10 text-center shadow-sm">
        
        {/* Simple Broken Link Icon */}
        <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
          Website Decommissioned
        </h1>

        {/* Message */}
        <div className="space-y-4 text-gray-600 text-sm leading-relaxed mb-8">
          <p>
            This website has been permanently deactivated and is no longer available.
          </p>
          <p>
            The hosting, domain, and development services for this project have been terminated following the conclusion of the administrative agreement.
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 mb-6"></div>

        {/* Footer note */}
        <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
          Project Archived &copy; {new Date().getFullYear()}
        </p>

      </div>
    </div>
  );
}