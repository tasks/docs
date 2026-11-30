import React from 'react';
import Layout from '@theme/Layout';

export default function Refund() {
  return (
    <Layout title="Refunds & Cancellations">
      <div style={{padding: '2rem', maxWidth: '720px', margin: '0 auto'}}>
        <h2 id="refunds" style={{fontSize: 'var(--ifm-h1-font-size)'}}>Refunds</h2>
        <p>
          Refunds are available for 14 days following your initial purchase or the end of your free
          trial. Subsequent automatic renewals are non-refundable. To request a refund within this
          14-day window, use the appropriate method below.
        </p>
        <ul>
          <li>
            <strong>Google Play:</strong>{' '}
            <a href="https://support.google.com/googleplay/answer/15574897">
              request a refund on Google Play
            </a>
            . If it has been more than 48 hours since the charge, contact{' '}
            <a href="mailto:support@tasks.org">support@tasks.org</a>.
          </li>
          <li>
            <strong>Card payments:</strong> contact{' '}
            <a href="mailto:support@tasks.org">support@tasks.org</a>.
          </li>
        </ul>

        <h2 id="cancellations" style={{fontSize: 'var(--ifm-h1-font-size)'}}>Cancellations</h2>
        <p>
          You can cancel your subscription at any time using the appropriate method below.
        </p>
        <ul>
          <li>
            <strong>Google Play:</strong>{' '}
            <a href="https://play.google.com/store/account/subscriptions?package=org.tasks">
              manage your Tasks.org subscription on Google Play
            </a>
            .
          </li>
          <li>
            <strong>Card payments:</strong>{' '}
            <a href="https://billing.stripe.com/p/login/4gMaEX1Y49zy30v9LIcwg00">
              manage your subscription in the billing portal
            </a>
            .
          </li>
        </ul>
      </div>
    </Layout>
  );
}
