import React from "react";
import Link from "next/link";
import { siteConfig, buildMetadata } from "@/config/site.config";
export const metadata = buildMetadata({
  title: `Refund Policy | ${siteConfig.siteName}`,
  description: 'Refund Policy — refunds, exceptions, and request process.',
});
import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

export default function RefundPolicy() {
  return (
  <main className="max-w-5xl mx-auto pt-20 sm:pt-24 pb-12 px-4">
      <div className="transition-all duration-300 ease-out">
      <Card variant="terminal">
        <CardHeader>
          <h1 className="font-sans text-2xl font-semibold uppercase tracking-wide">Refund Policy</h1>
        </CardHeader>
        <CardContent>
          <div className="text-base lg:text-lg space-y-4">
          <p className="text-sm text-muted-foreground mb-4">Last updated: August 20, 2025.</p>

          <p className="mb-4">This Refund Policy applies to purchases and services made through parvezdev.com and to any related offerings or services provided by Parvez Hossain. References to &quot;we&quot;, &quot;us&quot;, or &quot;our&quot; refer to Parvez Hossain where applicable.</p>

          <p className="mb-2 text-sm font-medium">Minimal collection statement</p>
          <p className="mb-2 text-sm">We do not collect personal details about you unless it is necessary to provide a service you requested, required by law, or you voluntarily provide them.</p>

          <h2 id="toc" className="font-display text-lg font-bold uppercase tracking-wide mt-6">Table of Contents</h2>
          <ul className="list-disc list-inside my-3 space-y-1 text-sm">
            <li><Link href="#summary" className="underline text-primary">Summary</Link></li>
            <li><Link href="#scope" className="underline text-primary">Scope</Link></li>
            <li><Link href="#no-refund" className="underline text-primary">No Refund Policy</Link></li>
            <li><Link href="#exceptions" className="underline text-primary">Exceptions</Link></li>
            <li><Link href="#requests" className="underline text-primary">How to Request a Refund</Link></li>
            <li><Link href="#payments" className="underline text-primary">Payment Processing & Fees</Link></li>
            <li><Link href="#disputes" className="underline text-primary">Dispute Resolution</Link></li>
            <li><Link href="#contact" className="underline text-primary">Contact</Link></li>
          </ul>

          <h3id="summary" className="mt-4 font-semibold">Summary</h3>
          <p className="mb-2 text-sm">We generally do not provide refunds for payments made on the Sites. Purchasing a service constitutes acceptance that the sale is final, unless an exception applies or otherwise required by applicable law. This no-refund approach is appropriate for bespoke services, deposits, and project-based work where work commences upon payment.</p>

          <h3id="scope" className="mt-4 font-semibold">Scope</h3>
          <p className="mb-2 text-sm">This Policy covers paid services, deposits, and fees charged for project work, consulting, and digital goods sold directly by Parvez Hossain via parvezdev.com.</p>

          <h3id="no-refund" className="mt-4 font-semibold">No Refund Policy</h3>
          <p className="mb-2 text-sm">Except as set out below, all payments are non-refundable. By purchasing services you acknowledge and agree that payments are final.</p>

          <h3id="exceptions" className="mt-4 font-semibold">Exceptions</h3>
          <div className="mb-2 text-sm">Exceptions are rare but may include:
            <ul className="list-disc list-inside ml-5 mt-2">
              <li>Duplicate charges or clear billing errors confirmed with our
                payment processor.</li>
              <li>Where required by applicable law or consumer protection
                regulations in your jurisdiction.</li>
              <li>Material breach of an express written agreement by us.</li>
            </ul>
          </div>

          <h3id="requests" className="mt-4 font-semibold">How to Request a Refund</h3>
          <div className="mb-2 text-sm">To request a refund, please do the following:
            <ol className="list-decimal list-inside ml-5 mt-2">
              <li>Identify where you purchased the service (parvezdev.com) and include an invoice/order number or proof of
                payment.</li>
              <li>Email <a className="underline text-primary" href="mailto:parvezhossainme@gmail.com">parvezhossainme@gmail.com</a> with your request and supporting documentation.
              </li>
              <li>We will acknowledge receipt within 7 business days and may
                request additional information to verify the claim.
              </li>
              <li>If approved, refunds will be processed using the original
                payment method where possible. The timing to receive a refund
                may vary depending on your bank or payment provider.
              </li>
            </ol>
          </div>

          <h3id="payments" className="mt-4 font-semibold">Payment Processing & Fees</h3>
          <p className="mb-2 text-sm">Payments processed through third-party gateways are subject to their terms. We are not responsible for processing fees charged by payment providers and may not be able to recover fees when issuing refunds.</p>

          <h3id="disputes" className="mt-4 font-semibold">Dispute Resolution</h3>
          <p className="mb-2 text-sm">If a payment dispute arises, parties should contact us at the addresses below to attempt an amicable resolution. Governing law is the laws of India; for international customers, local consumer protection laws may also apply.</p>

          <h3id="contact" className="mt-4 font-semibold">Contact</h3>
          <p className="mb-2 text-sm">For refund requests or questions: <a className="underline text-primary" href="mailto:parvezhossainme@gmail.com">parvezhossainme@gmail.com</a>. General inquiries: <a className="underline text-primary" href="mailto:parvezhossainme@gmail.com">parvezhossainme@gmail.com</a>.</p>

          <p className="mt-6 text-sm">This Refund Policy may be updated occasionally. The &quot;Last updated&quot; date at the top of this page indicates the most recent revision; please check this page periodically.</p>
          </div>
        </CardContent>
  </Card>
  </div>
    </main>
  );
}
