import { motion } from "framer-motion";
import { certificates } from "../../data/certificates";
import useScrollAnimation from "../../hooks/useScrollAnimation";

const Certifications = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 relative" aria-labelledby="certifications-title">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 id="certifications-title" className="section-title gradient-text">
            Certifications
          </h2>
          <p className="section-subtitle">
            Professional certifications and achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.id}
                className="glass glow-border rounded-2xl p-6 text-center glass-hover group cursor-default"
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div
                  className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${cert.color}15` }}
                >
                  <Icon
                    className="text-2xl"
                    style={{ color: cert.color }}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-semibold text-text mb-1">{cert.title}</h3>
                <p className="text-xs text-accent mb-3">{cert.issuer}</p>
                <p className="text-sm text-muted leading-relaxed">
                  {cert.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
