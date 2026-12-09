import { motion, type Variants } from 'framer-motion';
import { MapPin, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '@/config/profile';

interface ContactInfoProps {
  variants: Variants;
}

const ContactInfo = ({ variants }: ContactInfoProps) => {
  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      url: PROFILE.githubUrl,
      color: 'hover:text-gray-300',
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      url: PROFILE.linkedinUrl,
      color: 'hover:text-blue-400',
    },
  ];

  return (
    <motion.div variants={variants} className="space-y-8">
      <div>
        <h3 className="text-2xl font-semibold mb-6 text-primary">Location</h3>
        <motion.a
          href={PROFILE.locationHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 glass rounded-lg hover:bg-primary/10 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          whileHover={{ x: 5 }}
        >
          <span className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <MapPin className="w-5 h-5 icon-primary" aria-hidden="true" />
          </span>
          {PROFILE.locationDisplay}
        </motion.a>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-6 text-primary">Profiles</h3>
        <div className="flex space-x-4">
          {socialLinks.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`interactive-icon-button glass h-14 w-14 rounded-lg ${social.color} group`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`Visit my ${social.name} profile`}
            >
              <social.icon className="w-6 h-6 icon-primary" />
            </motion.a>
          ))}
        </div>
      </div>

      <motion.div className="p-6 glass rounded-lg" variants={variants}>
        <h3 className="text-lg font-semibold mb-3">Quick response</h3>
        <p className="text-muted-foreground">
          Typical reply time is within one business day. If the brief is time-sensitive, email or
          LinkedIn is the fastest route.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default ContactInfo;
