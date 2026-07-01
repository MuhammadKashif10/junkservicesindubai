import type { IconType } from "react-icons";
import { FaClock, FaTags, FaShieldAlt, FaLeaf } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";
import { SITE } from "@/lib/site";
import type { BlogPost } from "@/lib/blog";

// Default brand content — every article gets this section unless a post
// overrides it. Kept in sync in tone with the homepage "Why Choose Us" block.
const DEFAULT_HEADING = "Why Choose Junk Service in Dubai";
const DEFAULT_INTRO = `As a local, fully insured team, ${SITE.name} makes clearing your space simple — fast pickups, fair upfront pricing and responsible disposal across every Dubai community.`;

const DEFAULT_POINTS: { icon: IconType; title: string; description: string }[] = [
  { icon: FaClock, title: "Same-Day Availability", description: "Book today and, where crews are free, we clear it today — with no rush surcharge." },
  { icon: FaTags, title: "Fair, Upfront Pricing", description: "A flat price agreed before we arrive, based on volume, items and access. No surprises." },
  { icon: FaShieldAlt, title: "Insured, Uniformed Crews", description: "Background-checked teams who do all the lifting and protect your floors, lifts and walls." },
  { icon: FaLeaf, title: "Responsible Disposal", description: "We sort for reuse, donation and recycling in line with Dubai Municipality guidance." },
];

/**
 * Brand "Why Choose Junk Service in Dubai" trust section. Always renders — with
 * default brand content, or a per-post override when `post.whyChooseUs` is set.
 */
export function WhyChooseUs({ content }: { content?: BlogPost["whyChooseUs"] }) {
  const heading = content?.heading ?? DEFAULT_HEADING;
  const intro = content?.intro ?? DEFAULT_INTRO;
  const overridePoints = content?.points;

  return (
    <section aria-label={heading} className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
      <h2 className="text-xl font-bold text-foreground text-balance md:text-2xl">{heading}</h2>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">{intro}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {overridePoints
          ? overridePoints.map((p) => (
              <div key={p.title} className="flex gap-3">
                <FaRegCircleCheck className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                <div>
                  <h3 className="text-base font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                </div>
              </div>
            ))
          : DEFAULT_POINTS.map((p) => (
              <div key={p.title} className="flex gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                </div>
              </div>
            ))}
      </div>
    </section>
  );
}
