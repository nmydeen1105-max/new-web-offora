import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";
import t5 from "@/assets/team-5.jpg";
import t6 from "@/assets/team-6.jpg";
import t7 from "@/assets/team-7.jpg";

const team = [
  { name: "Harihara Prabu", role: "CEO & Founder of OFFORA", img: t1, mail: "amara@offora.studio" },
  { name: "Mugilan", role: "CTO of OFFORA ", img: t2, mail: "kai@offora.studio" },
  { name: "Mydeen", role: "Web Developer", img: t3, mail: "lina@offora.studio" },
  { name: "Maheshwari", role: "Web Developer", img: t4, mail: "marcus@offora.studio" },
  { name: "Sasha Okafor", role: "CTT & Tech Lead", img: t5, mail: "sasha@offora.studio" },
  { name: "Elias Hartwell", role: "Design Director", img: t6, mail: "elias@offora.studio" },
  { name: "Noor Aziz", role: "Head of Motion", img: t7, mail: "noor@offora.studio" },
];

export function Team() {
  return (
    <section id="team" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="The People" title="Builders, thinkers and quiet obsessives." />

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.65, 0, 0.35, 1] }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-surface">
                <motion.img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  width={640}
                  height={800}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-transparent opacity-90" />
                <a
                  href={`mailto:${m.mail}`}
                  className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-brand hover:text-primary-foreground"
                  aria-label={`Email ${m.name}`}
                >
                  <Mail size={16} />
                </a>
              </div>
              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-xl">{m.name}</h3>
                  <span className="font-display text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                <a
                  href={`mailto:${m.mail}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-brand"
                >
                  Get in touch <span>→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}