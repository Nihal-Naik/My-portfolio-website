
import { FaGithub, FaLinkedin, FaRegCopyright } from "react-icons/fa";
import Astronaut from "../models/Astronaut";

const Footer = () => {
    return (
        <section className="bg-gray-950/60 h-auto md:h-90 flex items-center py-10 md:py-0">

            <div className="grid grid-cols-1 md:flex items-center justify-center w-full">

                
                <div className="w-full md:w-[60%] relative h-[280px] md:h-auto">

                    <div className="absolute top-0 right-39 md:bottom-0 md:top-auto md:-left-50 z-20">
                        <Astronaut className='' />
                    </div>

                    <div className="absolute left-[15%] top-23 sm:-translate-x-8 md:-translate-x-8 lg:translate-x-5 xl:translate-x-20 2xl:translate-x-50  md:-top-17 font-space font-extrabold text-6xl sm:text-7xl lg:text-8xl text-white">
                        Contact
                        <p className="text-orange-500">me</p>
                    </div>

                </div>

                
                <div className="w-full md:w-[40%] grid justify-center sm:-translate-x-7 md:justify-items-start relative">

                    <div className="grid justify-center gap-5 items-center mb-8">
                        <a href="mailto:nihalnaik88479@gmail.com" target="_blank" className="text-white font-space font-bold text-md lg:text-3xl hover:text-orange-500 active:text-orange-500">
                            nihalnaik88479@gmail.com
                        </a>

                        <a href="https://github.com/Nihal-Naik" target="_blank" className="text-white font-space font-bold text-md lg:text-3xl hover:text-orange-500 active:text-orange-500">
                            Github
                        </a>

                        <a href="https://www.linkedin.com/in/nihal-a-naik/" target="_blank" className="text-white font-space font-bold text-md lg:text-3xl hover:text-orange-500 active:text-orange-500">
                            Linkedin
                        </a>
                    </div>

                   <div className="text-white text=md lg:text-2xl font-space flex items-center gap-2">
                        <span><FaRegCopyright /></span>
                        <p>
                             {new Date().getFullYear()} | Nihal Naik. 
                        </p>

                        
                    </div>

                </div>

            </div>
        </section>
    )
}

export default Footer
