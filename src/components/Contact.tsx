import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { getEnquiryTopic } from '@/config/enquiry';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import EnquiryEmail from '@/components/EnquiryEmail';
import ContactInfo from '@/components/ContactInfo';
import SectionHeading from '@/components/SectionHeading';

const ContactForm = lazy(() => import('@/components/ContactForm'));

const EnquiryFallback = () => (
  <p role="status" data-client-only className="text-sm text-muted-foreground">
    Loading enquiry form…
  </p>
);

const Contact = () => {
  const { search, hash, key } = useLocation();
  const initialTopic = getEnquiryTopic(search, hash);
  const { ref, inView } = useInView({
    rootMargin: '480px 0px',
    triggerOnce: true,
    fallbackInView: true,
  });
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      ref={ref}
      id="contact"
      tabIndex={-1}
      aria-label="Work with me"
      className="section-shell section-anchor px-4"
    >
      <div className="container mx-auto">
        <motion.div
          variants={containerVariants}
          initial={false}
          animate="visible"
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-16">
            <SectionHeading
              label="Contact"
              title="Work with me"
              description="Get in touch about a job opportunity, a front-end project, technical consultancy, or team leadership."
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <motion.div variants={itemVariants}>
              <Card className="glass border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-2xl">Quick enquiry</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {inView ? (
                    <Suspense fallback={<EnquiryFallback />}>
                      <ContactForm
                        initialTopic={initialTopic}
                        visitKey={hash === '#contact' ? key : undefined}
                      />
                    </Suspense>
                  ) : (
                    <EnquiryFallback />
                  )}
                  <EnquiryEmail />
                </CardContent>
              </Card>
            </motion.div>
            <ContactInfo variants={itemVariants} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
