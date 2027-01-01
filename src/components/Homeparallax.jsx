import forelayer from '../assets/images/astronaut.svg'
import { useParallax } from 'react-scroll-parallax';
import { motion, useScroll, useTransform } from 'motion/react';
import { TiArrowDown } from "react-icons/ti";

const Homeparallax = () => {

    const fore = useParallax({ speed: 30 })
    const text = useParallax({ speed: 5 })

    const { scrollY } = useScroll();

    const opacity = useTransform(scrollY, [0, 100], [1, 0]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
            className='grid justify-center items-center'
        >
            <motion.div className="relative w-[100vw] h-[60vh] sm:h-[40vh] md:h-[100vh] flex justify-center items-center">

                <motion.img
                    ref={fore.ref}
                    className="absolute top-0 sm:top-[-25%] scale-120 sm:scale-90 sm:translate-x-[-10rem] w-[80%] h-full z-2"
                    src={forelayer}
                    alt=""
                />

                <div
                    ref={text.ref}
                    className="absolute translate-y-2/3 md:-translate-y-5 z-1 text-orange-100 text-center"
                >
                    <h1 className='text-6xl md:text-[25vh] font-grotesk font-extrabold'>
                        NIHAL NAIK
                    </h1>

                    <p className='text-lg font-space md:text-3xl font-bold'>
                        SOFTWARE ENGINEER, FULL STACK DEVELOPER.
                    </p>
                </div>

            </motion.div>

            
            <motion.div
                style={{ opacity }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="flex flex-col w-full justify-center gap-2 items-center md:-translate-y-55 lg:-translate-y-60"
            >
                <div className="w-8  xl:w-16 h-5 xl:h-10 rotate-90 border-2 lg:border-4 border-orange-100 rounded-2xl" />

                <TiArrowDown className="text-orange-100 font-extrabold text-5xl lg:text-7xl animate-bounce" />
            </motion.div>

        </motion.div>
    )
}

export default Homeparallax