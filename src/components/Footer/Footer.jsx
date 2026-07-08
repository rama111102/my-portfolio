import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-8 border-t border-white/5" role="contentinfo">
      <div className="section-container">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>&copy; {currentYear} Rama</p>
          <p className="flex items-center gap-1">
            Built with React, Tailwind CSS & Framer Motion
            <FaHeart className="text-red-400 text-xs mx-1" aria-hidden="true" />
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
