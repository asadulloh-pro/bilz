import { contactPhone, footerLinks, navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-card-border bg-card/20 py-16 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-400 to-indigo-600 text-sm font-bold text-white">
                B
              </span>
              <span className="font-[family-name:var(--font-barlow)] text-xl font-bold">
                BILLZ
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Store automation for clothing retailers. Inventory, POS, customers,
              finance, and analytics in one platform.
            </p>
            <a
              href={`tel:${contactPhone.replace(/\s/g, "")}`}
              className="mt-4 inline-block text-sm font-medium text-accent-teal hover:underline"
            >
              {contactPhone}
            </a>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold">{title}</h4>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold">Quick links</h4>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-card-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} BILLZ. All rights reserved.
          </p>
          <p className="text-sm text-muted">Uzbekistan</p>
        </div>
      </div>
    </footer>
  );
}
