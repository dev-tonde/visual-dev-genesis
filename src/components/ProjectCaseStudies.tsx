import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PROJECT_CASE_STUDIES, type ProjectCaseStudy } from '@/config/projectCaseStudies';
import { getEnquiryHref } from '@/config/enquiry';

interface ProjectCaseStudiesProps {
  verifiedRepoNames: Set<string> | null;
}

const CaseStudyCard = ({
  caseStudy,
  isVerifiedRepo,
}: {
  caseStudy: ProjectCaseStudy;
  isVerifiedRepo: boolean;
}) => (
  <Card className="glass-vibrant border-0 shadow-md">
    <CardHeader className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{caseStudy.category}</Badge>
        {isVerifiedRepo && <Badge variant="outline">Public repository</Badge>}
      </div>
      <CardTitle as="h4" className="text-2xl">
        {caseStudy.projectName}
      </CardTitle>
      <CardDescription className="max-w-3xl leading-relaxed text-foreground/80">
        {caseStudy.overview}
      </CardDescription>
      <ul aria-label="Technologies" className="flex flex-wrap gap-2">
        {caseStudy.stack.map((technology) => (
          <li key={technology}>
            <Badge variant="outline">{technology}</Badge>
          </li>
        ))}
      </ul>
    </CardHeader>
    <CardContent className="space-y-5">
      <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground">
        {caseStudy.findings.map((finding) => (
          <p key={finding}>{finding}</p>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
        {caseStudy.evidence && (
          <a
            href={caseStudy.evidence.href}
            className="rounded-sm font-medium text-primary underline underline-offset-4"
          >
            {caseStudy.evidence.label}
          </a>
        )}
        <a
          href={caseStudy.repoUrl}
          aria-label={`View repository for ${caseStudy.projectName}`}
          className="rounded-sm font-medium text-primary underline underline-offset-4"
        >
          View repository
        </a>
        {caseStudy.liveUrl && (
          <a
            href={caseStudy.liveUrl}
            aria-label={`Visit live site for ${caseStudy.projectName}`}
            className="rounded-sm font-medium text-primary underline underline-offset-4"
          >
            Visit live site
          </a>
        )}
      </div>
      <Button
        asChild
        variant="outline"
        className="h-auto min-h-10 max-w-full whitespace-normal text-center"
      >
        <Link
          to={getEnquiryHref('development')}
          aria-label={`Discuss a similar project to ${caseStudy.projectName}`}
        >
          Discuss a similar project
        </Link>
      </Button>
    </CardContent>
  </Card>
);

const ProjectCaseStudies = ({ verifiedRepoNames }: ProjectCaseStudiesProps) => (
  <div className="space-y-6">
    <h3 className="text-3xl font-bold md:text-4xl">Selected case studies</h3>
    {PROJECT_CASE_STUDIES.map((caseStudy) => (
      <CaseStudyCard
        key={caseStudy.slug}
        caseStudy={caseStudy}
        isVerifiedRepo={verifiedRepoNames?.has(caseStudy.repoName.toLowerCase()) ?? false}
      />
    ))}
  </div>
);

export default ProjectCaseStudies;
