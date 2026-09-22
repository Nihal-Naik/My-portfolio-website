import { motion, AnimatePresence } from "motion/react";
import { flipexp } from "../../features/detect/expSlice";
import { useDispatch } from "react-redux";
import { useState } from "react";

const containerVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.1,
      duration: 0.4,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0,
    x: -100,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

const Variants = {
  hidden: { scale: 0 },
  visible: { scale: 1 },
};

const experienceData = [
  {
    title: "Intern Web Developer at Genora Infotech. 07/2023-09/2023",
    points: [
      "Developed an Optical Character Recognition (OCR) web application integrated with Firebase for database and storage functionalities.",

      "The platform allowed users to upload image files and search for specific words.",

      "The software would search the image files stored in the database and return links to images of documents that contained the entered word.",

      "To ensure data security, all admin routes were protected with authentication, allowing access only to authorized users.",
    ],
  },

  {
    title: "Apprentice at Goa Electricity Department. 09/2025-09/2026",
    points: [
      "Redesigned and developed the existing Goa Electricity Department online services website using HTML, CSS, and JavaScript, modernizing legacy layouts into a clean, responsive interface.",

      "Implemented full responsive design using modern CSS techniques, ensuring seamless usability across devices and reducing mobile layout issues by ~90%.",

      "Improved page usability and accessibility by restructuring forms and content hierarchy, resulting in a more intuitive experience for end users.",

      "Optimized frontend performance and maintainability, leading to a 25–30% reduction in layout-related bugs and rework.",

      "Developed dynamic electricity tariff category filtering based on connection type and consumer category, along with a self-declaration document upload feature for new connections with loads up to 5 kW, as per GED guidelines.",

      "Troubleshot SAP utility errors through the Error Log Clearance Protocol (ELCP) for new connections, disconnections, and meter replacement processes.",

      "Investigated and resolved Report a Problem (RAP) cases raised by subdivision authorities, addressing meter mismatches, PIN-code discrepancies, incorrect consumer data, and other system issues.",
    ],
  },
];

const Experience = () => {
  const dispatch = useDispatch();

  const [currentExperience, setCurrentExperience] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextExperience = () => {
    setDirection(1);
    setCurrentExperience((prev) => (prev + 1) % experienceData.length);
  };

  const previousExperience = () => {
    setDirection(-1);
    setCurrentExperience(
      (prev) => (prev - 1 + experienceData.length) % experienceData.length
    );
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      className="left-1/2 -translate-x-1/2 absolute top-15 md:top-0 flex sm:p-10 box-border z-40 justify-center items-center w-[100vw] h-full"
    >
      <motion.div
        variants={containerVariants}
        className="bg-[rgba(0,0,0,0.6)] w-full max-w-6xl p-[6%] md:p-[5%] rounded-lg"
      >
        {/* ================= DESKTOP ================= */}

        <div className="hidden md:block">
          {experienceData.map((experience, index) => (
            <div key={index} className={index !== 0 ? "mt-8" : ""}>
              <motion.h1
                variants={Variants}
                className="text-white text-2xl md:text-4xl font-space"
              >
                {experience.title}
              </motion.h1>

              <motion.ul className="text-white text-xs md:text-lg font-space list-disc pl-5">
                {experience.points.map((point, pointIndex) => (
                  <motion.li
                    key={pointIndex}
                    variants={Variants}
                    className="mb-2"
                  >
                    {point}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>

        {/* ================= MOBILE ================= */}

        <div className="md:hidden relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentExperience}
              custom={direction}
              initial={{
                opacity: 0,
                x: direction > 0 ? 100 : -100,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: direction > 0 ? -100 : 100,
              }}
              transition={{
                duration: 0.35,
                ease: "easeInOut",
              }}
            >
              <h1 className="text-white text-xl font-space mb-5 leading-relaxed">
                {experienceData[currentExperience].title}
              </h1>

              <ul className="text-white text-sm font-space list-disc pl-5 space-y-3">
                {experienceData[currentExperience].points.map(
                  (point, index) => (
                    <li key={index}>{point}</li>
                  )
                )}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Slider */}

          <div className="flex justify-center items-center gap-6 mt-8">
            <motion.button
              whileTap={{ scale: 0.8 }}
              whileHover={{ scale: 1.15 }}
              onClick={previousExperience}
              className="text-white text-3xl w-10 h-10 flex justify-center items-center"
              aria-label="Previous experience"
            >
              ←
            </motion.button>

            <div className="flex gap-2">
              {experienceData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentExperience ? 1 : -1);
                    setCurrentExperience(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentExperience === index
                      ? "bg-white scale-125"
                      : "bg-gray-500"
                  }`}
                  aria-label={`Show experience ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.8 }}
              whileHover={{ scale: 1.15 }}
              onClick={nextExperience}
              className="text-white text-3xl w-10 h-10 flex justify-center items-center"
              aria-label="Next experience"
            >
              →
            </motion.button>
          </div>
        </div>

        {/* ================= GO BACK ================= */}

        <motion.p
          onClick={() => dispatch(flipexp())}
          whileHover={{ scale: 1.2 }}
          whileTap={{ rotate: 180 }}
          className="text-white text-center cursor-pointer text-2xl sm:text-4xl mt-8 mb-4 font-space"
        >
          Go Back
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default Experience;