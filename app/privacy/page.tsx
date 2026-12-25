import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What 9tivity collects through this website, why we collect it, and how to see, correct or delete the details you sent us.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <section className="page-head prose">
      <h1 className="display h-m">Privacy</h1>
      <h2>What we collect</h2>
      <p>The details you type into our enquiry form, the page you sent it from and any campaign tags in the link you followed.</p>
      <h2>Why</h2>
      <p>To reply to you, prepare your growth check and see which of our marketing leads to enquiries.</p>
      <h2>Analytics and advertising cookies</h2>
      <p>If you allow them, Google Analytics, Google Tag Manager, Microsoft Clarity and Meta Pixel record how you use this site, including clicks and scrolling. They stay off unless you allow them, and you can change your choice using Cookie settings in the footer.</p>
      <h2>Service providers</h2>
      <p>The site is hosted on Vercel. Enquiries and analytics data are processed by the providers we use to receive and measure them, including Google, Microsoft and Meta.</p>
      <h2>Your choices</h2>
      <p>To see, correct or delete your details, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </section>
  );
}
