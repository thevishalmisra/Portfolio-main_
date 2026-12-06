"use client";

import { useState, useCallback, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "../hooks/use-media-query";
import Image from "next/image";
import { Github, Globe } from "lucide-react";
import projectsData from "../content/projects.json";

interface Project {
  id: string;
  title: string;
  year: string;
  description: string;
  image?: string;
  imageLayout?: "screenshot" | "full-screenshot" | "logo";
  titleInImage?: boolean;

  gitUrl?: string;
  deployUrl?: string;
}

const projects = projectsData as Project[];

function ProjectLinks({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const linkClassName =
    "rounded-full border border-white/20 bg-white/10 p-2 text-white backdrop-blur-md transition-all hover:bg-white hover:text-black lg:p-3 lg:duration-300 lg:hover:scale-110";
  const stopCardClick = (event: MouseEvent<HTMLAnchorElement>) =>
    event.stopPropagation();

  return (
    <div className={`flex shrink-0 gap-3 ${className ?? ""}`}>
      {project.deployUrl && (
        <a
          href={project.deployUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
          title="View Live Project"
          aria-label={`View ${project.title} live`}
          onClick={stopCardClick}
        >
          <Globe className="size-4 lg:size-5" />
        </a>
      )}
      {project.gitUrl && (
        <a
          href={project.gitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
          title="View Code"
          aria-label={`View ${project.title} code on GitHub`}
          onClick={stopCardClick}
        >
          <Github className="size-4 lg:size-5" />
        </a>
      )}
    </div>
  );
}

function ProjectPreview({
  project,
  isActive,
  showTitle = false,
}: {
  project: Project;
  isActive: boolean;
  showTitle?: boolean;
}) {
  const [imageSettled, setImageSettled] = useState(false);
  const reduceMotion = useReducedMotion();
  const showDetails = isActive && (!project.image || imageSettled);
  const cropScreenshot = project.imageLayout === "screenshot";
  const isScreenshot = cropScreenshot || project.imageLayout === "full-screenshot";
  const isLogo = project.imageLayout === "logo";
  const markImageSettled = () => setImageSettled(true);

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${isScreenshot ? "bg-[#e9edf5]" : "bg-background"}`}
    >
      {(isLogo || !project.image) && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-br from-slate-700 via-slate-900 to-slate-950"
        />
      )}
      {project.image && (
        <div
          className={
            isLogo
              ? "absolute left-1/2 top-[41%] h-[42%] w-[40%] max-w-44 -translate-x-1/2 -translate-y-1/2"
              : cropScreenshot
                ? "absolute inset-y-0 left-1/2 w-[200%] -translate-x-1/2"
                : "absolute inset-0"
          }
        >
          <Image
            src={project.image}
            alt={isScreenshot ? `${project.title} homepage screenshot` : project.title}
            fill
            className={isLogo || isScreenshot ? "object-contain" : "object-cover"}
            sizes={
              isLogo
                ? "(max-width: 639px) 40vw, 176px"
                : cropScreenshot
                  ? "(max-width: 1023px) 200vw, 100vw"
                  : "(max-width: 1023px) 100vw, 65vw"
            }
            onLoad={markImageSettled}
            onError={markImageSettled}
          />
        </div>
      )}

      <motion.div
        initial={false}
        animate={{
          opacity: showDetails ? 1 : 0,
          y: showDetails || reduceMotion ? 0 : 8,
        }}
        transition={{
          delay: showDetails && !reduceMotion ? 0.3 : 0,
          duration: reduceMotion ? 0 : showDetails ? 0.3 : 0.15,
          ease: "easeOut",
        }}
        inert={!showDetails}
        className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 px-5 pb-5 pt-16 text-white lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pb-6"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/90 via-black/75 to-transparent"
        />
        <div className="relative min-w-0 max-w-xl space-y-1.5 drop-shadow-sm">
          {(showTitle || project.year) && (
            <div className="flex items-baseline gap-2">
              {showTitle && (
                <h3 className="text-xl font-semibold leading-tight lg:text-2xl">
                  {project.title}
                </h3>
              )}
              {project.year && (
                <span className="text-sm font-normal text-white/75">
                  {project.year}
                </span>
              )}
            </div>
          )}
          <p className="text-sm leading-relaxed text-white/90 lg:text-base">
            {project.description}
          </p>
        </div>
        <ProjectLinks
          project={project}
          className="pointer-events-auto relative self-end"
        />
      </motion.div>
    </div>
  );
}

export default function ProjectGallery() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [selectedId, setSelectedId] = useState<string | null>(
    projects[0]?.id ?? null,
  );

  const handleMouseEnter = useCallback(
    (id: string) => {
      if (isDesktop) {
        setSelectedId(id);
      }
    },
    [isDesktop],
  );

  const handleClick = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const panelVariants = {
    desktop: (isActive: boolean) => ({
      width: isActive ? "calc(100% - 24rem)" : "4rem",
      height: "100%",
    }),
    mobile: (isActive: boolean) => ({
      width: "100%",
      height: isActive ? "30rem" : "4rem",
    }),
  };

  return (
    <section className="h-auto lg:h-[60vh] w-full overflow-hidden bg-background rounded-3xl">
      <div className="h-auto lg:h-full w-full overflow-hidden">
        {/* Desktop Layout (Applied user structure) */}
        {isDesktop ? (
          <div className="flex h-full w-full flex-col lg:flex-row bg-background text-foreground overflow-x-auto no-scrollbar">
            <div className="mx-auto flex w-full flex-col md:h-full md:flex-row lg:min-w-full overflow-hidden">
              {projects.map((project) => {
                const isActive = selectedId === project.id;

                return (
                  <motion.div
                    key={project.id}
                    className="relative h-full cursor-pointer lg:border-r border-border overflow-hidden"
                    animate={panelVariants.desktop(isActive)}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                    onMouseEnter={() => handleMouseEnter(project.id)}
                    onClick={() => handleClick(project.id)}
                  >
                    {/* Vertical project label */}
                    <div
                      className={`absolute bottom-0 left-[2vw] flex w-[68vh] origin-[0_50%] transform justify-between pr-5 text-xl font-medium leading-[2.6vw] tracking-[-0.03em] -rotate-90 text-[2vw] whitespace-nowrap ${
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground/30"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isActive}
                        className="label w-full cursor-pointer border-b py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 md:w-auto md:border-0 md:py-0"
                      >
                        {project.title}
                      </button>
                    </div>

                    {/* Expanded Content (Image + Info) */}
                    <motion.div
                      className="h-full w-full rounded-[0.6vw] object-cover p-4 md:pl-16 relative"
                      animate={{ opacity: isActive ? 1 : 0 }}
                    >
                      <div className="h-full w-full overflow-hidden rounded-xl">
                        <ProjectPreview project={project} isActive={isActive} />
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mobile Layout (Preserved as requested) */
          <div className="h-auto w-full overflow-hidden">
            <div className="flex h-auto w-full flex-col">
              {projects.map((project) => {
                const isActive = selectedId === project.id;
                return (
                  <motion.div
                    key={project.id}
                    className="relative cursor-pointer border-b border-border overflow-hidden shrink-0"
                    initial={false}
                    animate={panelVariants.mobile(isActive)}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                    onClick={() => handleClick(project.id)}
                  >
                    <motion.div
                      className="absolute bottom-0 left-4 top-0 z-20 flex items-center whitespace-nowrap text-foreground has-focus-visible:opacity-100!"
                      style={{ width: "auto" }}
                      animate={{ opacity: isActive ? 0 : 1 }}
                    >
                      <button
                        type="button"
                        aria-expanded={isActive}
                        className="cursor-pointer text-lg font-medium tracking-tight focus-visible:rounded-md focus-visible:bg-background focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        {project.title}
                      </button>
                    </motion.div>

                    <motion.div
                      className="absolute inset-0"
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                    >
                      <ProjectPreview
                        project={project}
                        isActive={isActive}
                        showTitle={!project.titleInImage}
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
