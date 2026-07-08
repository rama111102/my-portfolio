import { motion } from "framer-motion";
import { ABOUT_BADGES } from "../../utils/constants";
import useScrollAnimation from "../../hooks/useScrollAnimation";

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 relative" aria-labelledby="about-title">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 id="about-title" className="section-title gradient-text">
            About Me
          </h2>
          <p className="section-subtitle">
            Get to know more about my journey and interests
          </p>
        </motion.div>

        <motion.div
          className="glass glow-border rounded-3xl p-8 md:p-12 max-w-4xl"
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-lg text-muted leading-relaxed mb-8">
            I&apos;m currently pursuing a B.Tech in Computer Science Engineering.
            My interests include web development, Python programming, machine
            learning, and problem solving. I enjoy transforming ideas into
            functional applications and continuously exploring new technologies.
          </p>

          <div className="flex flex-wrap gap-3" role="list" aria-label="Skills and interests">
            {ABOUT_BADGES.map((badge, index) => (
              <motion.span
                key={badge}
                className="px-4 py-2 rounded-full text-sm font-medium glass glass-hover cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                role="listitem"
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
