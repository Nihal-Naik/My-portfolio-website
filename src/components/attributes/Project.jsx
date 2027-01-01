import { motion } from "motion/react";
import { CgMediaLive } from "react-icons/cg";
import { FaGithub } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { flipproject } from "../../features/detect/projectSlice";
import ytcf from "../../assets/images/ytcf-logo.svg";
import mjta from "../../assets/images/mjta.svg";
import mtlt from "../../assets/images/mtlt.svg";
import mrca from "../../assets/images/mrca.svg";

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

const Project = () => {
  const dispatch = useDispatch();
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      className=" -top-[1rem] md:top-0 absolute  flex p-0 sm:p-10 box-border z-40 justify-center items-center w-full"
    >
      <div className="grid bg-[rgba(0,0,0,0.6)] w-full md:w-[80%] md:p-10 p-0 gap-5">
        <motion.h1
          variants={Variants}
          className="text-white text-2xl md:text-4xl font-space"
        >
          Personal Projects-
        </motion.h1>

        <motion.div
          variants={containerVariants}
          className=" grid grid-cols-2 grid-rows-2 md:grid-rows-2 w-full justify-center gap-2  "
        >
          <motion.div
            variants={Variants}
            className=" grid font-space justify-around items-center text-white p-[5%] gap-2 col-span-1 md:col-span-1 row-span-1 bg-[rgba(0,0,0,0.6)] text-sm md:text-3xl"
          >
            <div>
              <p>Youtube Comment Filterer</p>
              <img src={ytcf} alt="" className="h-40 " />
            </div>
            <div className="grid gap-1 md:gap-2">
              <a
                target="_blank"
                href="https://github.com/Nihal-Naik/youtube_comment_filter"
                classname='hover:text-orange-500 active:text-orange-500'
              >
                Github
              </a>
              <a
                href="https://microsoftedge.microsoft.com/addons/detail/youtube-comment-filter/njbdbjgijeoillkhofhbhfaegmbdniia"
                target="_blank"
                classname='hover:text-orange-500 active:text-orange-500'
              >
                Show project
            </a>
            </div>
          </motion.div>

          <motion.div
            variants={Variants}
            className="grid justify-around items-center cursor-pointer  font-space text-white p-[5%] gap-2 col-span-1 md:col-span-1 row-span-1 bg-[rgba(0,0,0,0.6)] text-sm md:text-3xl"
          >
            <div>
              <p>ToDo List</p>
              <img src={mtlt} alt="" className="h-40 " />
            </div>
            <div className="grid gap-1 md:gap-2">
              <a
                href="https://github.com/Nihal-Naik/mern-todo-app-with-typescript"
                target="_blank"
                classname='hover:text-orange-500 active:text-orange-500'
              >
                Github
              </a>
              <a href="https://justtodo-lavd.onrender.com" target="_blank" classname='hover:text-orange-500 active:text-orange-500'>
                Show project
              </a>
            </div>
          </motion.div>
          <motion.div
            variants={Variants}
            className="grid justify-around items-center cursor-pointer  font-space text-white p-[5%] col-span-2 md:col-span-2 row-span-1 bg-[rgba(0,0,0,0.6)] text-sm md:text-3xl"
          >
            <div>
              <p>Real Time Chat App</p>
              <img src={mrca} alt="" className="h-40 " />
            </div>
            <div className="grid gap-1 md:gap-2">
              <a
                href="https://github.com/Nihal-Naik/Let-s-Converse--Mern-real-time-chat-app-" target="_blank" classname='hover:text-orange-500 active:text-orange-500'
              >
                Github
              </a>
              <a href="https://lets-converse.onrender.com/" target="_blank" classname='hover:text-orange-500 active:text-orange-500'>
                Show project
              </a>
            </div>
          </motion.div>
          <motion.div
            variants={Variants}
            onClick={() => dispatch(flipproject())}
            className="bg-[rgba(0,0,0,0.6)]  md:p-0 p-2 grid items-center md:justify-center text-white text-center cursor-pointer text-2xl sm:text-4xl mb-4 font-space  col-span-1 row-span-1 md:col-span-1"
          >
            <motion.p whileHover={{ scale: 1.2 }} whileTap={{ rotate: 180 }}>
              Go Back
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Project;
