import type { Metadata } from 'next';
import { LegalPage, SUPPORT_EMAIL } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Support — LogisticsHub' };

export default function SupportPage() {
  return (
    <LegalPage title="Support" updated="December 10, 2026">
      <p>
        Need help with your account, a listing, or want to report a user or listing? Email us at{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and we will get back to you.
      </p>
      <h2>Delete your account</h2>
      <p>In the app: Settings &rarr; Delete account. Or email us and we will delete it for you.</p>
    </LegalPage>
  );
}
