import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { MdRocket } from "react-icons/md";

const Startup = ({ setLoading }) => {
  return (
    <div className="w-full h-full overflow-hidden">

      <CountUp
        start={0}
        end={100}
        duration={4}
        suffix="%"
        delay={0}
        onEnd={() => setLoading(false)}
      >
        {({ countUpRef }) => (

          <div className="h-screen flex flex-col gap-5 justify-center items-center font-space">

          
            <div className="relative flex justify-center items-center">

              <div className="absolute top-[75%] left-1/2 -translate-x-1/2 z-0 pointer-events-none">

                {[-1, 0, 1].map((item) => (
                  <motion.div
                    key={item}
                    className="absolute rounded-full bg-gray-100 blur-xs"
                    style={{
                      width: item === 0 ? 65 : 50,
                      height: item === 0 ? 65 : 50,
                      left: item * 25,
                    }}
                    initial={{
                      opacity: 0,
                      scale: 0.3,
                      y: 0,
                    }}
                    animate={{
                      opacity: [0.2, 0.8, 0.6, 0],
                      scale: [0.4, 1, 1.5, 2],
                      y: [0, 15, 35, 60],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: 0.8 + (item + 1) * 0.15,
                      repeat: 1,
                      ease: "easeOut",
                    }}
                  />
                ))}

              </div>

              <motion.div
                initial={{
                  scaleY: 0,
                  opacity: 0,
                }}
                animate={{
                  scaleY: [0, 0.18,0.4, 1],
                  opacity: [0, 0.9, 0.7],
                }}
                transition={{
                  delay: 2.8,
                  duration: 1.2,
                  times: [0, 0.25, 1],
                  ease: "easeIn",
                }}
                style={{
                  transformOrigin: "bottom",
                  clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                  background: `
                    linear-gradient(
                      to top,
                      rgba(210,210,210,0.15),
                      rgba(230,230,230,0.55),
                      rgba(255,255,255,0.9)
                    )
                  `,
                  marginLeft: "-90px",
                }}
                className="
                  absolute
                  bottom-[-10px]
                  left-1/2
                  w-[180px]
                  h-[600px]
                  blur-md
                  z-0
                  pointer-events-none
                "
              />

              <motion.p
                initial={{
                  y: 0,
                  rotate: 0,
                }}
                animate={{
                  x: [0, -2, 2, -3, 3, -2, 2, 0],
                  rotate: [0, -3, 3, -4, 4, -3, 3, 0],
                  y: [0, 0, 0, 0, 0, -20, -100, -600],
                }}
                transition={{
                  x: {
                    duration: 1.2,
                    repeat: 1,
                    ease: "linear",
                  },
                  rotate: {
                    duration: 1.2,
                    repeat: 1,
                    ease: "linear",
                  },
                  y: {
                    duration: 4,
                    times: [
                      0,
                      0.2,
                      0.4,
                      0.5,
                      0.6,
                      0.7,
                      0.85,
                      1,
                    ],
                    ease: "easeIn",
                  },
                }}
                className="relative z-10 text-white text-9xl sm:text-9xl "
              >
                <MdRocket />
              </motion.p>

            </div>

            <p
              className="text-white font-space text-3xl sm:text-6xl"
              ref={countUpRef}
            />

          </div>

        )}
      </CountUp>

    </div>
  );
};

export default Startup;
