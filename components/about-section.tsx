

// import { useRef } from "react"
// import Image from "next/image"
// import Link from "next/link"
// import { FaCircle } from "react-icons/fa"
// import { motion, useInView } from "framer-motion"

// export default function AboutSection() {
//   const headerRefAboutPage = useRef(null)
//   const textRefAboutPage = useRef(null)
//   const buttonRefAboutPage = useRef(null)
//   const imageRefAboutPage = useRef(null)

//   const headerInView = useInView(headerRefAboutPage, { once: true, amount: 0.3 })
//   const textInView = useInView(textRefAboutPage, { once: true, amount: 0.3 })
//   const buttonInView = useInView(buttonRefAboutPage, { once: true, amount: 0.3 })
//   const imageInView = useInView(imageRefAboutPage, { once: true, amount: 0.3 })

//   return (
//     <section className="bg-[#041424] text-white sidePadding">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

//         {/* Text Content */}
//         <div className="flex flex-col justify-between order-1 lg:order-1">
//           <div className="flex flex-col justify-center">
//             <motion.div 
//               ref={headerRefAboutPage}
//               className="flex items-center space-x-2 mb-4"
//               initial={{ opacity: 0, x: -20 }}
//               animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
//               transition={{ duration: 0.5 }}
//             >
//               <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
//               <span className="text-sm tracking-wider text-[#9A9FA0]">ABOUT US</span>
//             </motion.div>

//             <motion.h2 
//               className="text-3xl md:text-4xl font-medium mb-6 text-[#FFFFFF]"
//               initial={{ opacity: 0, y: 30 }}
//               animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
//               transition={{ duration: 0.5, delay: 0.2 }}
//             >
//               Trusted Business Consultants with Proven Results
//             </motion.h2>

//             {/* IMAGE: Only show on small screens under heading */}
//             <motion.div 
//               className="relative h-[300px] md:h-[400px] lg:h-[450px] rounded-md overflow-hidden mb-6 block lg:hidden"
//             >
//               <img
//                 src="/assets/about.jpg"
//                 alt="Business consultants meeting"
//                 fill
//                 className="object-cover"
//                 priority
//               />
//             </motion.div>

//             <motion.div 
//               ref={textRefAboutPage}
//               className="space-y-4 text-[#9A9FA0] font-normal text-sm md:text-base"
//               initial={{ opacity: 0, y: 30 }}
//               animate={textInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
//               transition={{ duration: 0.5, delay: 0.3 }}
//             >
//               <p>
//                 In an era where business dynamics are rapidly evolving, Create Business Consulting and Services
//                 emerged to drive data-driven strategies to bridge this gap. Capitalizing on Pakistan's emerging
//                 talent, Create was founded by a group of seasoned professionals, bringing over 30 years of
//                 cumulative experience.
//               </p>

//               <p>
//                 Our expertise lies across key industries, including Technology, Media and Telecommunications
//                 (TMT), Healthcare, Luxury Fashion, Tourism, Agri-Tech, Retail and Education. Each member of our
//                 core team has honed their skills through hands-on experience in leading multinational
//                 corporations, regional market leaders and successful startups.
//               </p>
//             </motion.div>
//           </div>

//           <motion.div 
//             ref={buttonRefAboutPage}
//             className="mt-8"
//             initial={{ opacity: 0, y: 20 }}
//             animate={buttonInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
//             transition={{ duration: 0.5, delay: 0.4 }}
//           >
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <Link
//                 href="/about"
//                 className="bg-[#FFC516] hover:bg-yellow-500 text-[#09141E] font-medium rounded-[4px] py-2 px-6 inline-block transition-colors"
//               >
//                 Learn more about us
//               </Link>
//             </motion.div>
//           </motion.div>
//         </div>

//         {/* IMAGE: Only show on large screens on the right */}
//         <motion.div 
//           className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-md overflow-hidden order-2 hidden lg:block"
//           transition={{ duration: 0.7, delay: 0.2 }}
//           whileHover={{ scale: 1.02 }}
//         >
//           <img
//             src="/assets/about.jpg"
//             alt="Business consultants"
//             fill
//             className="object-cover"
//             priority
//           />
//         </motion.div>

//       </div>
//     </section>
//   )
// }
////////////////////////////////////////



"use client"

import Image from "next/image"
import { FaCircle } from "react-icons/fa"
import { motion, useInView, useAnimation, animate } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import Link from "next/link"

// Custom counter component for animated numbers
export const Counter = ({ from, to, duration = 2, suffix = "", className = "" } : any) => {
  const nodeRef = useRef(null)
  const controls = useAnimation()
  const inView = useInView(nodeRef, { once: true, amount: 0.3 })
  const [count, setCount] = useState(from)

  useEffect(() => {
    if (inView) {
      const node = nodeRef.current

      const controls = animate(from, to, {
        duration,
        onUpdate: (value : any) => {
          setCount(Math.floor(value ))
        },
        ease: "easeOut",
      })

      return () => controls.stop()
    }
  }, [from, to, duration, inView])

  return (
    <span ref={nodeRef} className={className}>
      {count}
      {suffix}
    </span>
  )
}

export default function AboutSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })

  const clientsRef = useRef(null)
  const clientsInView = useInView(clientsRef, { once: true, amount: 0.3 })

  const circlesRef = useRef(null)
  const circlesInView = useInView(circlesRef, { once: true, amount: 0.3 })

  // Animation variants for the circles
  const circleVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section ref={sectionRef} className="bg-[#041424] text-white sidePadding">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left side with image */}
          <div>
            <motion.div
              className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <img src="/assets/about.jpg" alt="Business consultant working" className="object-cover" />
            </motion.div>

            <motion.div
              className="mt-8 lg:mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-[#9A9FA0] text-sm md:text-base mb-8">
                Our expertise spans high-impact industries, including Technology, Media & Telecommunications (TMT), Healthcare, Luxury Fashion, Tourism, Agri-Tech, Retail, and Education. Our team combines global insight with local understanding, shaped by hands-on experience in top multinational firms, regional leaders, and agile startups.
              </p>

              <div className="flex flex-col md:flex-row items-center gap-6">
                <Link href={"contact-us"} >
                <motion.button
                  className="bg-[#FFC516] cursor-pointer hover:bg-yellow-500 text-[#09141E] font-medium px-6 py-2 rounded-md"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Us
                </motion.button>
                </Link>

                <div className="flex items-center gap-3">
                  <motion.div
                    ref={clientsRef}
                    className="flex items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={clientsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    <motion.div className="flex -space-x-3">
                      {[1, 2, 3].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-10 h-10 rounded-full border-2 border-[#DAE5F0] overflow-hidden bg-gray-300"
                          initial={{ opacity: 0, x: -10 }}
                          animate={clientsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                          transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
                          whileHover={{ y: -3 }}
                        >
                          <img
                            src="/assets/whyChoose.jpg"
                            alt="Client"
                            width={40}
                            height={40}
                            className="object-cover"
                          />
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                  <p className="text-sm text-[#FFFFFF] font-medium">10M+ Impact Across the World.</p>
                </div>
              </div>
            </motion.div>
          </div>
          {/* Right side with content */}
          <div className="space-y-6">
            <motion.div
              className="flex items-center space-x-2 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
             <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
            <span style={{fontSize:"16px"}} className="text-sm tracking-wider text-[#9A9FA0]">About us</span>
            </motion.div>

            <motion.h1
              className="text-3xl md:text-4xl text-[#FFFFFF] font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Trusted Business Consultants with Proven Results
            </motion.h1>

            <motion.p
              className="text-[#9A9FA0] text-sm md:text-base"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
             In today’s fast-changing business world, Creare Business Consulting was founded to bridge strategy and execution through insight-led solutions. Built on Pakistan’s rising talent, we bring 30+ years of collective experience to help businesses thrive locally and globally.
            </motion.p>

            {/* Stats circles */}
            <div ref={circlesRef} className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-0 py-6">
              <motion.div
                className="relative"
                variants={circleVariants}
                initial="hidden"
                animate={circlesInView ? "visible" : "hidden"}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {/* First circle */}
                <div className="w-[240px] h-[240px] rounded-full border bg-[#FFFFFF1A] border-[#FFFFFF] flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold">
                    <Counter from={0} to={15} duration={2.5} className="text-4xl font-bold" />
                    <span className="text-2xl">+</span>
                  </span>
                  <p className="text-center text-sm px-6 text-[#9A9FA0]"> Experts Building Impact</p>
                </div>
              </motion.div>

              {/* Second circle */}
              <motion.div
                className="w-[240px] h-[240px] rounded-full border bg-[#FFFFFF1A] border-[#FFFFFF] flex flex-col items-center justify-center md:ml-[-20px]"
                variants={circleVariants}
                initial="hidden"
                animate={circlesInView ? "visible" : "hidden"}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <div className="flex items-end">
                  <Counter from={0} to={50} duration={2.5} className="text-4xl font-bold text-[#FFFFFF]" />
                  <span className="text-xl mb-1 text-[#FFFFFF]">M+</span>
                </div>
                <p className="text-center text-sm px-6 text-[#9A9FA0]"> Value Delivered Across Sectors</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
