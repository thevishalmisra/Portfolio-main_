"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useView, type View } from "./context/ViewContext";
import HomeSection from "./components/sections/HomeSection";
import AboutSection from "./components/sections/AboutSection";
import WorksSection from "./components/sections/WorksSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ContactSection from "./components/sections/ContactSection";

const sections: Record<View, React.ComponentType> = {
  home: HomeSection,
  about: AboutSection,
  works: WorksSection,
  projects: ProjectsSection,
  contact: ContactSection,
};

export default function Page() {
  const { view } = useView();
  const Active = sections[view];

  return (
    <div className="relative">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="w-full will-change-[transform,opacity]"
        >
          <Active />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
