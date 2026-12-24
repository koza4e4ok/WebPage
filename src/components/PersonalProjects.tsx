import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { playConfirm, playHover, playTick } from "../lib/audioEngine";
import { haptic } from "../hooks/useHaptic";
import { useCarousel } from "../hooks/useCarousel";
import { CarouselDots } from "./CarouselDots";
import { PROJECT_BUTTON, ProjectTitleBar, TechTags } from "./ProjectCardParts";
import { personalProjects } from "../content/profile";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function PersonalProjects() {
  const carousel = useCarousel<HTMLDivElement>();

  return (
    <section
      id="personal"
      className="w-full h-full flex-shrink-0 snap-start snap-always p-1 sm:p-2 md:p-4 lg:p-8 lg:max-xl:p-3 compact:p-2 flex items-center justify-center"
    >
      <div className="w-full max-w-6xl mx-auto h-full hacker-card p-2.5 sm:p-4 md:p-6 flex flex-col justify-center relative z-10 overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-5 short:mb-3 md:mb-4 w-full shrink-0"
        >
          <div className="border-l-4 border-terminal-green pl-2.5 lg:pl-6">
            <motion.h2 variants={itemVariants} className="text-[11px] sm:text-xs lg:text-sm font-mono text-terminal-dim uppercase tracking-widest mb-1 lg:mb-2">
              {">_"} LS PERSONAL/
            </motion.h2>
            <motion.h3 variants={itemVariants} className="text-3xl short:text-2xl sm:text-3xl md:text-5xl compact:text-4xl font-terminal text-gray-900 dark:text-gray-200">
              Built For Fun.
            </motion.h3>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          ref={carousel.ref}
          className="flex lg:grid lg:grid-cols-3 overflow-x-auto snap-x snap-mandatory gap-3 lg:gap-6 compact:gap-3 min-h-0 custom-scrollbar mobile-scrollbar-none -mx-2 px-2 lg:mx-0 lg:px-0"
        >
          {personalProjects.map((project) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              onMouseEnter={playHover}
              className="w-[85%] sm:w-[320px] lg:w-auto shrink-0 lg:shrink snap-center bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-xl flex flex-col overflow-hidden hover:border-terminal-green/50 hover:shadow-[0_4px_20px_rgba(0,255,65,0.08)] transition-all duration-300 min-h-0 landscape-phone:min-h-max"
            >
              <ProjectTitleBar folder="personal" title={project.title} status={project.status} />

              {/* The image is the only part that shrinks, so text and buttons stay visible on short screens. */}
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
                width={800}
                height={427}
                className="w-full h-32 sm:h-44 lg:h-48 min-h-0 shrink object-cover border-b border-terminal-green/20"
              />

              <div className="p-4 short:p-3 compact:p-3 grow shrink-0 flex flex-col">
                <p className="font-mono text-[11px] uppercase tracking-widest text-gray-500 mb-1 truncate">{project.kind}</p>
                <h4 className="text-xl lg:text-2xl compact:text-xl font-terminal leading-none text-gray-900 dark:text-gray-200 mb-2">
                  {project.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-xs xl:text-[13px] leading-snug font-mono mb-3 short:mb-2 compact:mb-2">
                  {project.description}
                </p>

                <TechTags title={project.title} tech={project.tech} />

                <div className="flex gap-2 md:gap-1.5 pt-3 short:pt-2">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.linkLabel} ${project.title}`}
                    onClick={() => { playConfirm(); haptic("confirm"); }}
                    onMouseEnter={playTick}
                    className={`${PROJECT_BUTTON} flex-1`}
                  >
                    <ExternalLink size={12} className="mr-1" /> {project.linkLabel}
                  </a>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`View ${project.title} on GitHub`}
                      title={`View ${project.title} on GitHub`}
                      onClick={() => { playConfirm(); haptic("confirm"); }}
                      onMouseEnter={playTick}
                      className={`${PROJECT_BUTTON} hacker-btn-alt min-w-11 md:min-w-[32px]`}
                    >
                      <Github size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <CarouselDots
          labels={personalProjects.map((project) => project.title)}
          active={carousel.index}
          onSelect={carousel.scrollToIndex}
          groupLabel="Personal projects"
          className="lg:hidden"
        />
      </div>
    </section>
  );
}
