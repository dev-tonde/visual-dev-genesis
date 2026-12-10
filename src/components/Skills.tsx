import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SectionHeading from '@/components/SectionHeading';
import {
  ACCESSIBILITY_EVIDENCE,
  CHECKOUT_EXPIRY_SOURCE,
  FIRST_LOAD_EVIDENCE,
} from '@/config/projectCaseStudies';

const capabilities = [
  {
    title: 'React and TypeScript',
    example:
      'Hosted Payment Page uses a typed quote to decide when to show payment instructions and when to exit the payment view.',
    label: 'Inspect the payment component',
    href: CHECKOUT_EXPIRY_SOURCE,
  },
  {
    title: 'Accessibility',
    example:
      'Portfolio section links move keyboard focus to the destination heading. Dialogs restore focus when dismissed.',
    label: 'Review keyboard and accessibility checks',
    href: ACCESSIBILITY_EVIDENCE,
  },
  {
    title: 'Performance',
    example:
      'The portfolio renders its homepage at build time and hydrates the existing hero. The comparison includes three cold mobile runs per revision.',
    label: 'Review the Lighthouse measurements',
    href: FIRST_LOAD_EVIDENCE,
  },
];

const Skills = () => (
  <section id="about" className="section-shell section-anchor px-4">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        className="mb-12"
        title="Skills & Expertise"
        description="Examples from public projects, with source code and verification you can inspect."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {capabilities.map(({ title, example, label, href }) => (
          <Card key={title} className="glass-vibrant flex flex-col border-0">
            <CardHeader>
              <CardTitle className="text-xl">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-4">
              <p className="text-sm leading-relaxed text-muted-foreground">{example}</p>
              <a
                href={href}
                className="mt-auto w-fit rounded-sm font-medium text-primary underline underline-offset-4"
              >
                {label}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
