import { faqs, services } from "@/lib/content";
import { site, socials } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary of the site for AI tools. Built from the same content as the pages, so it stays in step. */
export function GET() {
  const text = [
    `# ${site.name}`,
    "",
    `> ${site.name} is an outcome-delivering growth firm in ${site.location}. We get businesses found on Google, Maps and AI answers, and turn that into enquiries.`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.description}`),
    "",
    "## Work and products",
    `- [Case study: Diecast by Fariq](${site.url}/work/diecast-search-growth)`,
    `- [9ORM](${site.url}/products/9orm)`,
    `- [9Connect](${site.url}/products/9connect)`,
    "",
    "## Common questions",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Contact",
    `- Email: ${site.email}`,
    ...socials.map((s) => `- ${s.name}: ${s.url}`),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
