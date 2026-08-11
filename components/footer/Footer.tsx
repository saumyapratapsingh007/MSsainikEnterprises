import Link from "next/link";
import { Container, Divider, Grid, Stack } from "@/components/ui";
import { brandConfig, contactConfig, navigationConfig, socialLinksConfig } from "@/config";

const footerGroups = [
  { title: "Quick Links", links: navigationConfig.primary },
  { title: "Products", links: [] },
  { title: "Company", links: [] },
  { title: "Support", links: [] },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-pepper)] py-14 text-[var(--color-off-white)] md:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <Stack className="gap-5">
            <h2 className="font-serif text-4xl">{brandConfig.name}</h2>
            <p className="max-w-sm text-sm leading-7 text-white/60">
              Premium footer foundation for brand, newsletter, support, and contact content.
            </p>
            <div className="text-sm text-white/60">
              <p><a href={`mailto:${contactConfig.email}`} className="transition hover:text-white">{contactConfig.email}</a></p>
              <p>WhatsApp: {contactConfig.primaryWhatsAppNumber.replace(/^91/, "+91 ")}</p>
            </div>
          </Stack>

          <Grid className="grid-cols-2 gap-8 md:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-medium uppercase tracking-[0.12em] text-[var(--color-muted-gold)]">
                  {group.title}
                </h3>
                <ul className="mt-4 grid gap-3 text-sm text-white/60">
                  {group.links.length > 0 ? (
                    group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="transition hover:text-white">
                          {link.label}
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li>Placeholder</li>
                  )}
                </ul>
              </div>
            ))}
          </Grid>
        </div>

        <Divider className="my-8 border-white/10" />

        <div className="flex flex-col gap-4 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>Copyright placeholder</p>
          <div className="flex flex-wrap gap-4">
            {Object.entries(socialLinksConfig).map(([label, href]) => (
              <a key={label} href={href || "#"} className="capitalize transition hover:text-white">
                {label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
