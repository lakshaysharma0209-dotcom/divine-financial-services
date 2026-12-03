import { useState } from 'react';
import { LEGAL_CONTENT } from '../../data/siteContent';
import Header from './Header';
import Footer from './Footer';
import LegalModal from './LegalModal';

export default function Layout({ children }) {
  const [legalKey, setLegalKey] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer onOpenLegal={(key) => setLegalKey(key)} />
      <LegalModal
        activeLegal={legalKey ? LEGAL_CONTENT[legalKey] : null}
        onClose={() => setLegalKey(null)}
      />
    </div>
  );
}
