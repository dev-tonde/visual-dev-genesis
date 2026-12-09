import { PROFILE } from '@/config/profile';

const EnquiryEmail = () => (
  <p className="text-sm text-muted-foreground">
    Email me at{' '}
    <a href={PROFILE.emailHref} className="underline hover:text-foreground">
      {PROFILE.email}
    </a>
    .
  </p>
);

export default EnquiryEmail;
