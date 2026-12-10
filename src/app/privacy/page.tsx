import type { Metadata } from 'next';
import { LegalPage, SUPPORT_EMAIL } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Privacy Policy — LogisticsHub' };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 10, 2026">
      <p>
        LogisticsHub (&quot;we&quot;, &quot;us&quot;) operates a marketplace that connects shippers and carriers
        through our website and mobile app. This policy explains what we collect and how we use it.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>Account details: name, email address, username, phone number, and role (shipper or carrier).</li>
        <li>Location: the home/operating base you enter, and your device location if you allow it, used to show nearby shipments and carriers.</li>
        <li>Content you post: shipment and vehicle listings, notes, photos, profile photo, bio, and reviews.</li>
        <li>Usage data: expressions of interest and shipment status updates.</li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To create and operate your account and show listings relevant to you.</li>
        <li>To share your contact details (name, phone, email) with the other party when you express interest in, or are assigned to, a listing.</li>
        <li>To send account emails such as login details and notifications.</li>
        <li>To keep the platform safe, prevent abuse, and comply with the law.</li>
      </ul>

      <h2>Sharing</h2>
      <p>
        We do not sell your personal information. We share it only with other platform users as described above, and with
        service providers that help us run the service (hosting, email delivery, file storage, maps/places lookup, and
        payment processing on our website).
      </p>

      <h2>Photos, camera and location</h2>
      <p>
        The app asks for camera and photo library access only when you attach photos to listings or set a profile photo,
        and for location only while the app is in use. You can deny these permissions in your device settings.
      </p>

      <h2>Data retention and deletion</h2>
      <p>
        You can delete your account at any time in the app under Settings &rarr; Delete account. This permanently removes
        your account, listings, interests and reviews. You can also email us at{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> to request deletion.
      </p>

      <h2>Security</h2>
      <p>Passwords are stored hashed, and data is transmitted over HTTPS.</p>

      <h2>Children</h2>
      <p>The service is not directed to children under 18.</p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
