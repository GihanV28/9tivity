import { existsSync } from "node:fs";
import path from "node:path";
import JsonLd from "@/components/JsonLd";
import TeamCard from "@/components/TeamCard";
import { site } from "@/lib/site";
import { initials, team, type Person } from "@/lib/team";

/** Use the real photo once it is added to /public/team, otherwise the initials placeholder. */
const photoFor = (p: Person) => (existsSync(path.join(process.cwd(), "public", p.photo)) ? p.photo : null);
const tones = ["green", "ink", "green", "ink"] as const;

/**
 * Homepage "About" section: short intro and the team as four equal tiles in one row (desktop).
 * Each tile shows the photo, name and role; hovering, focusing or tapping it slides the bio up over the photo.
 * Server component (checks for photo files at build).
 */
export default function AboutSection() {
  return (
    <section id="about" className="team light" aria-labelledby="about-h">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": team.map((p) => ({
            "@type": "Person",
            name: p.name,
            jobTitle: p.role,
            worksFor: { "@type": "Organization", "@id": `${site.url}/#business`, name: site.name },
          })),
        }}
      />
      <div className="shead">
        <h2 id="about-h" className="display h-l">About 9tivity</h2>
        <p className="lead">
          9tivity is an outcome-delivering growth firm based in Colombo, Sri Lanka. We check whether customers can find your business on
          Google, Maps and AI tools such as ChatGPT, Gemini and Perplexity, then build and run the plan that turns
          that visibility into enquiries. We report what we measure, against your numbers.
        </p>
      </div>
      <ul className="team-grid">
        {team.map((p, i) => (
          <li key={p.slug}>
            <TeamCard
              name={p.name}
              role={p.role}
              bio={p.bio}
              photo={photoFor(p)}
              initials={initials(p.name)}
              tone={tones[i % tones.length]}
              sizes="(max-width: 559px) 90vw, (max-width: 899px) 45vw, 24vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
