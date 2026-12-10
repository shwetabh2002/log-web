import type { Metadata } from 'next';
import { LegalPage, SUPPORT_EMAIL } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Terms of Service — LogisticsHub' };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 10, 2026">
      <p>By using LogisticsHub you agree to these terms.</p>

      <h2>The service</h2>
      <p>
        LogisticsHub is a marketplace that helps shippers and carriers find each other. We are not a party to any
        agreement between users. Pricing, payment, pickup, delivery, and any dispute are handled directly between users,
        outside the platform.
      </p>

      <h2>Accounts</h2>
      <p>
        You are responsible for the accuracy of your information and for keeping your password secure. Accounts may be
        suspended or removed for violations of these terms.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>No false, misleading, illegal, or fraudulent listings.</li>
        <li>No harassment, abuse, or spam toward other users.</li>
        <li>No shipping of illegal or prohibited items.</li>
      </ul>
      <p>
        Users can report objectionable listings or users from within the app. We review reports and may remove content or
        accounts, typically within 24 hours.
      </p>

      <h2>Subscriptions</h2>
      <p>Paid plans, where applicable, are purchased and managed through our website.</p>

      <h2>Disclaimer and liability</h2>
      <p>
        The service is provided &quot;as is&quot;. To the extent permitted by law, we are not liable for losses arising from
        transactions between users.
      </p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </LegalPage>
  );
}
