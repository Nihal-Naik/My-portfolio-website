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
    title: "Intern Web Developer @ Genora Infotech. 07/2023-09/2023",
    points: [
      "Developed an Optical Character Recognition (OCR) web application integrated with Firebase for database and storage functionalities.",

      "The platform allowed users to upload image files and search for specific words.",

      "The software would search the image files stored in the database and return links to images of documents that contained the entered word.",

      "To ensure data security, all admin routes were protected with authentication, allowing access only to authorized users.",
    ],
  },

  {
    title: "Apprentice @ Goa Electricity Department. 2025-2026",
    points: [
      "Redesigned and developed the existing Goa Electricity Department eservices website, modernizing legacy layouts into a clean, responsive interface.",

      "Implemented full responsive design using modern CSS techniques, ensuring seamless usability across devices and reducing mobile layout issues by ~90%.",

      "Implemented a self-declaration document upload feature for new electricity connections up to 5 kW",

      "Developed dynamic electricity tariff category filtering based on connection type and consumer category ",

      "Provided SAP application support by resolving system error logs and addressing RAPs (Report a Problem) reported by GED staff members."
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
      className="left-1/2 -translate-x-1/2 absolute -top-8 md:top-0 flex sm:p-10 box-border z-40 justify-center items-center w-[100vw] h-full "
    >
      <motion.div
        variants={containerVariants}
        className="bg-[rgba(0,0,0,0.6)] w-full max-w-6xl p-[6%] md:p-[5%] rounded-lg"
      >

        <div className=" relative overflow-scroll">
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
              <h1 className="text-white text-lg md:text-3xl font-space mb-5 leading-relaxed">
                {experienceData[currentExperience].title}
              </h1>

              <ul className="text-white text-sm md:text-xl font-space list-disc pl-5 space-y-3 overflow-visible">
                {experienceData[currentExperience].points.map(
                  (point, index) => (
                    <li key={index}>{point}</li>
                  )
                )}
              </ul>
            </motion.div>
          </AnimatePresence>

          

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

       

        <motion.p
          onClick={() => dispatch(flipexp())}
          whileHover={{ scale: 1.2 }}
          whileTap={{ rotate: 180 }}
          className="text-white text-center cursor-pointer text-2xl sm:text-4xl mt-2 mb-4 font-space"
        >
          Go Back
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default Experience;