# Tailkits UI v1: free sections

The 34 free sections of the first Tailkits UI, as tailkits.com serves them at
[tailkits.com/ui/free/v1/](https://tailkits.com/ui/free/v1/). The current library is v2, at the
[root of this repository](../README.md).

## Use them

With Tailwind CSS v4, copy the two files in `css/` next to your main CSS file and import them
after Tailwind:

```css
@import "tailwindcss";
@import "./tailkits-theme.css";
@import "./tailkits-motion.css";
```

Then paste a section from `html/`. The theme sets the colours, shadows and corners, under
shadcn's names (`--background`, `--primary`, ...) and a few `--tk-` names of its own.
The motion file adds the CSS-only entrances and hover states the sections ask for with
`data-tk-motion` and `data-tk-hover`, and stops them under `prefers-reduced-motion`. Text
takes your project's `font-sans`; the previews use Plus Jakarta Sans.

Each section is also a React component in the registry, for example:

```bash
npx shadcn@latest add https://tailkits.com/r/free-hero-1.json
```

Until December 2026 this repository held an earlier copy of these sections in `components/`,
written in Tailwind's default colours. It is in the git history.

## Sections

| Section | Code | Preview |
|---|---|---|
| Announcement Bar 1 | [HTML](html/announcement-bar-1.html) | [tailkits.com/ui/iframe/free/announcement-bar-1/](https://tailkits.com/ui/iframe/free/announcement-bar-1/) |
| Blog 1 | [HTML](html/blog-1.html) | [tailkits.com/ui/iframe/free/blog-1/](https://tailkits.com/ui/iframe/free/blog-1/) |
| Call to Action 1 | [HTML](html/call-to-action-1.html) | [tailkits.com/ui/iframe/free/call-to-action-1/](https://tailkits.com/ui/iframe/free/call-to-action-1/) |
| Call to Action 2 | [HTML](html/call-to-action-2.html) | [tailkits.com/ui/iframe/free/call-to-action-2/](https://tailkits.com/ui/iframe/free/call-to-action-2/) |
| Comparison 2 | [HTML](html/comparison-2.html) | [tailkits.com/ui/iframe/free/comparison-2/](https://tailkits.com/ui/iframe/free/comparison-2/) |
| Contact 1 | [HTML](html/contact-1.html) | [tailkits.com/ui/iframe/free/contact-1/](https://tailkits.com/ui/iframe/free/contact-1/) |
| FAQ 1 | [HTML](html/faq-1.html) | [tailkits.com/ui/iframe/free/faq-1/](https://tailkits.com/ui/iframe/free/faq-1/) |
| Features 1 | [HTML](html/features-1.html) | [tailkits.com/ui/iframe/free/features-1/](https://tailkits.com/ui/iframe/free/features-1/) |
| Features 2 | [HTML](html/features-2.html) | [tailkits.com/ui/iframe/free/features-2/](https://tailkits.com/ui/iframe/free/features-2/) |
| Features 3 | [HTML](html/features-3.html) | [tailkits.com/ui/iframe/free/features-3/](https://tailkits.com/ui/iframe/free/features-3/) |
| Features 4 | [HTML](html/features-4.html) | [tailkits.com/ui/iframe/free/features-4/](https://tailkits.com/ui/iframe/free/features-4/) |
| Footer 1 | [HTML](html/footer-1.html) | [tailkits.com/ui/iframe/free/footer-1/](https://tailkits.com/ui/iframe/free/footer-1/) |
| Footer 2 | [HTML](html/footer-2.html) | [tailkits.com/ui/iframe/free/footer-2/](https://tailkits.com/ui/iframe/free/footer-2/) |
| Header 1 | [HTML](html/header-1.html) | [tailkits.com/ui/iframe/free/header-1/](https://tailkits.com/ui/iframe/free/header-1/) |
| Header 2 | [HTML](html/header-2.html) | [tailkits.com/ui/iframe/free/header-2/](https://tailkits.com/ui/iframe/free/header-2/) |
| Hero 1 | [HTML](html/hero-1.html) | [tailkits.com/ui/iframe/free/hero-1/](https://tailkits.com/ui/iframe/free/hero-1/) |
| Hero 2 | [HTML](html/hero-2.html) | [tailkits.com/ui/iframe/free/hero-2/](https://tailkits.com/ui/iframe/free/hero-2/) |
| Hero 3 | [HTML](html/hero-3.html) | [tailkits.com/ui/iframe/free/hero-3/](https://tailkits.com/ui/iframe/free/hero-3/) |
| Hero 4 | [HTML](html/hero-4.html) | [tailkits.com/ui/iframe/free/hero-4/](https://tailkits.com/ui/iframe/free/hero-4/) |
| How It Works 1 | [HTML](html/how-it-works-1.html) | [tailkits.com/ui/iframe/free/how-it-works-1/](https://tailkits.com/ui/iframe/free/how-it-works-1/) |
| How It Works 2 | [HTML](html/how-it-works-2.html) | [tailkits.com/ui/iframe/free/how-it-works-2/](https://tailkits.com/ui/iframe/free/how-it-works-2/) |
| Integrations 1 | [HTML](html/integrations-1.html) | [tailkits.com/ui/iframe/free/integrations-1/](https://tailkits.com/ui/iframe/free/integrations-1/) |
| Launch 1 | [HTML](html/launch-1.html) | [tailkits.com/ui/iframe/free/launch-1/](https://tailkits.com/ui/iframe/free/launch-1/) |
| Logo Cloud 1 | [HTML](html/logo-cloud-1.html) | [tailkits.com/ui/iframe/free/logo-cloud-1/](https://tailkits.com/ui/iframe/free/logo-cloud-1/) |
| Navbar 1 | [HTML](html/navbar-1.html) | [tailkits.com/ui/iframe/free/navbar-1/](https://tailkits.com/ui/iframe/free/navbar-1/) |
| Navbar 2 | [HTML](html/navbar-2.html) | [tailkits.com/ui/iframe/free/navbar-2/](https://tailkits.com/ui/iframe/free/navbar-2/) |
| Newsletter 1 | [HTML](html/newsletter-1.html) | [tailkits.com/ui/iframe/free/newsletter-1/](https://tailkits.com/ui/iframe/free/newsletter-1/) |
| Pricing 1 | [HTML](html/pricing-1.html) | [tailkits.com/ui/iframe/free/pricing-1/](https://tailkits.com/ui/iframe/free/pricing-1/) |
| Pricing 2 | [HTML](html/pricing-2.html) | [tailkits.com/ui/iframe/free/pricing-2/](https://tailkits.com/ui/iframe/free/pricing-2/) |
| Stats 1 | [HTML](html/stats-1.html) | [tailkits.com/ui/iframe/free/stats-1/](https://tailkits.com/ui/iframe/free/stats-1/) |
| Team 1 | [HTML](html/team-1.html) | [tailkits.com/ui/iframe/free/team-1/](https://tailkits.com/ui/iframe/free/team-1/) |
| Testimonial 1 | [HTML](html/testimonial-1.html) | [tailkits.com/ui/iframe/free/testimonial-1/](https://tailkits.com/ui/iframe/free/testimonial-1/) |
| Testimonial 2 | [HTML](html/testimonial-2.html) | [tailkits.com/ui/iframe/free/testimonial-2/](https://tailkits.com/ui/iframe/free/testimonial-2/) |
| Waitlist 1 | [HTML](html/waitlist-1.html) | [tailkits.com/ui/iframe/free/waitlist-1/](https://tailkits.com/ui/iframe/free/waitlist-1/) |

## License

MIT, as the rest of the repository ([LICENSE](../LICENSE)). The pictures the sections load from
tailkits.com are samples: replace them with your own.
