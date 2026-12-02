import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/site/breadcrumbs';
import { DocumentHead } from '@/components/seo/document-head';
import { StructuredData } from '@/components/seo/structured-data';
import { pageSeo } from '@/config/seo';
import { siteConfig } from '@/config/site';
import { breadcrumbSchema, organizationSchema } from '@/lib/schema';

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export function PrivacyPolicyPage() {
  return (
    <>
      <DocumentHead seo={pageSeo.privacy} />
      <StructuredData data={[organizationSchema(), breadcrumbSchema(breadcrumbs)]} />
      <section className="bg-[#fbf8f1] section-space">
        <Container className="max-w-4xl">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="font-display text-heading-fluid leading-tight text-primary">Privacy Policy</h1>
          <div className="mt-8 grid gap-6 text-sm leading-7 text-muted-foreground">
            <p>The consultation and visit feedback forms prepare WhatsApp messages locally on your device. Form details are not submitted to a website database, CRM or email service.</p>
            <p>Enquiry details include your name, phone, optional email, service of interest, preferred contact time and message. Visit feedback can include your name, rating, optional visit date, comments and follow-up request. You choose whether to share these details by opening WhatsApp and tapping Send.</p>
            <p>When you use WhatsApp, Google Maps or LinkedIn links, that service’s privacy terms apply. Website fonts are requested from Google Fonts. Your feedback is private and is not automatically published as a testimonial.</p>
            <p>{siteConfig.business.name} uses messages it receives to respond to enquiries and consultation feedback. Follow-up about an enquiry is optional and can be requested in the form or directly on WhatsApp. You can ask Smita to stop contacting you or to remove the information you shared.</p>
            <p>Contact information is used for responding to inquiries and service conversations. It is not sold as a marketing list.</p>
            <p>For privacy questions, contact {siteConfig.contact.email.primary} or {siteConfig.contact.email.alternative}.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
