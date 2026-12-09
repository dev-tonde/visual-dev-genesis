import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { useSectionNavigation } from '@/hooks/useSectionNavigation';
import HeroParticleBackground from '@/components/HeroParticleBackground';

const Hero = () => {
  const navigateToSection = useSectionNavigation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,hsl(262_83%_68%_/_0.10),transparent_44%)]" />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/32 via-background/10 to-background/20" />
      <HeroParticleBackground />

      <motion.div
        className="relative z-30 container mx-auto px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="mb-8" variants={itemVariants}>
          <h1
            id="hero-title"
            className="text-5xl sm:text-6xl md:text-8xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4"
          >
            {PROFILE.fullName}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Senior Front-End Developer &amp; Team Lead
          </p>
          <p className="mt-3 text-muted-foreground">
            I build accessible web experiences with React, TypeScript, and Next.js.
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            size="lg"
            className="gradient-primary"
            onClick={() => navigateToSection('projects')}
          >
            View selected work
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
