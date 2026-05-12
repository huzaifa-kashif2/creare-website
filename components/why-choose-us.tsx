// "use client"

// import { useRef } from "react"
// import Image from "next/image"
// import { FaCircle } from "react-icons/fa"
// import { motion, useInView } from "framer-motion"

// export default function WhyChooseUs() {
//   const headerRef = useRef(null)
//   const pointsRef = useRef(null)
//   const clientsRef = useRef(null)
//   const imageRef = useRef(null)

//   const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
//   const pointsInView = useInView(pointsRef, { once: true, amount: 0.1 })
//   const clientsInView = useInView(clientsRef, { once: true, amount: 0.3 })
//   const imageInView = useInView(imageRef, { once: true, amount: 0.3 })

//   const points = [
//     {
//       title: "We Transform Goals into Results",
//       desc: "We becoming partners in your success by discovering new insights and helping decide on the strategic choices while decreasing barriers to commit to actions.",
//     },
//     {
//       title: "We plan for the long-run",
//       desc: "We are passionate about fostering a longterm relationship which sees your business reach new heights.",
//     },
//     {
//       title: "We put the client first",
//       desc: "We put clients at the core of our services, tailoring solutions to ensure our interventions derive the most value for our partners.",
//     },
//     {
//       title: "We challenge existing beliefs",
//       desc: "We will challenge your thinking by bringing a critical and outside-in perspective, enabling you to alter existing beliefs and behaviours.",
//     },
//   ]

//   return (
//     <section style={{ paddingTop: "0px", paddingBottom: "70px" }} className="bg-[#041424] text-white sidePadding">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         {/* Left Content */}
//         <div className="flex flex-col justify-center">
//           <motion.div
//             ref={headerRef}
//             className="flex items-center space-x-2 mb-4"
//             initial={{ opacity: 0, x: -20 }}
//             animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
//             transition={{ duration: 0.5 }}
//           >
//             <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
//             <span className="text-sm tracking-wider text-[#9A9FA0]">WHY CHOOSE US</span>
//           </motion.div>

//           <motion.h2
//             className="text-3xl md:text-4xl font-medium mb-6 text-[#FFFFFF]"
//             initial={{ opacity: 0, y: 30 }}
//             animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//           >
//             The Creare Advantage: Elevate Your Business Strategy
//           </motion.h2>

//           {/* Mobile image (below heading) */}
//           <motion.div
//             ref={imageRef}
//             className="relative h-[300px] md:h-[400px] mb-6 block lg:hidden"
//           >
//             <img
//               src="/assets/whyChoose.jpg"
//               alt="Business professional using tablet"
//               fill
//               className="object-cover rounded-md"
//               priority
//             />
//           </motion.div>

//           <motion.div
//             ref={pointsRef}
//             className="space-y-8"
//             initial={{ opacity: 0 }}
//             animate={pointsInView ? { opacity: 1 } : { opacity: 0 }}
//             transition={{ duration: 0.5, delay: 0.3 }}
//           >
//             {points.map((point, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={pointsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
//                 transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
//                 whileHover={{ x: 5 }}
//               >
//                 <div className="flex items-start mb-2">
//                   <motion.span
//                     className="text-[#FFFFFF] font-medium mr-2"
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     animate={pointsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
//                     transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
//                   >
//                     0{i + 1}/
//                   </motion.span>
//                   <motion.h3
//                     className="font-medium text-[#FFFFFF]"
//                     initial={{ opacity: 0 }}
//                     animate={pointsInView ? { opacity: 1 } : { opacity: 0 }}
//                     transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
//                   >
//                     {point.title}
//                   </motion.h3>
//                 </div>
//                 <motion.p
//                   className="text-[#9A9FA0] font-normal text-sm md:text-base"
//                   initial={{ opacity: 0 }}
//                   animate={pointsInView ? { opacity: 1 } : { opacity: 0 }}
//                   transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
//                 >
//                   {point.desc}
//                 </motion.p>
//               </motion.div>
//             ))}
//           </motion.div>

//           <motion.div
//             ref={clientsRef}
//             className="mt-10 flex items-center"
//             initial={{ opacity: 0, y: 20 }}
//             animate={clientsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
//             transition={{ duration: 0.5, delay: 0.6 }}
//           >
//             <motion.div className="flex -space-x-3">
//               {[1, 2, 3].map((_, i) => (
//                 <motion.div
//                   key={i}
//                   className="w-10 h-10 rounded-full border-2 border-[#DAE5F0] overflow-hidden bg-gray-300"
//                   initial={{ opacity: 0, x: -10 }}
//                   animate={clientsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
//                   transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
//                   whileHover={{ y: -3 }}
//                 >
//                   <img src="/assets/whyChoose.jpg" alt="Client" width={40} height={40} className="object-cover" />
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>

//           <motion.div
//             className="mt-2 text-sm text-[#9A9FA0]"
//             initial={{ opacity: 0 }}
//             animate={clientsInView ? { opacity: 1 } : { opacity: 0 }}
//             transition={{ duration: 0.5, delay: 0.8 }}
//           >
//             Trusted 1,000 Client
//           </motion.div>
//         </div>

//         {/* Desktop Image */}
//         <motion.div
//           ref={imageRef}
//           className="relative h-[300px] md:h-[400px] lg:h-auto hidden lg:block"
//           transition={{ duration: 0.7, delay: 0.2 }}
//           whileHover={{ scale: 1.02 }}
//         >
//           <img
//             src="/assets/whyChoose.jpg"
//             alt="Business professional using tablet"
//             fill
//             className="object-cover rounded-md"
//             priority
//           />
//         </motion.div>
//       </div>
//     </section>
//   )
// }




"use client"

import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { useRef, useState } from "react"
import { FaCircle } from "react-icons/fa"

const accordionItems = [
  {
    id: "01",
    title: "We Transform Goals into Results",
    content:
      "From insight to execution, we partner in your growth.",
  },
  {
    id: "02",
    title: "We plan for the long-run",
    content:
      "We build systems for sustainable impact, not quick fixes.",
  },
  {
    id: "03",
    title: "We put the client first",
    content:
      " Every solution is tailored to your vision and context.",
  },
  {
    id: "04",
    title: "We challenge existing beliefs",
    content:
      "We bring fresh thinking to unlock hidden opportunities.",
  },
]

export default function WhyChooseUs() {
  const [activeItem, setActiveItem] = useState("01")

  const clientsRef = useRef(null)
  const headerRef = useRef(null)
  const imageRef = useRef(null)
  const accordionRef = useRef(null)

  const clientsInView = useInView(clientsRef, { once: true, amount: 0.3 })
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const accordionInView = useInView(accordionRef, { once: true, amount: 0.3 })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const contentVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  }

  return (
    <section
      style={{ paddingTop: "0px", paddingBottom: "70px" }}
      className="bg-[#041424] relative text-white sidePadding"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <motion.div
            ref={headerRef}
            className="flex items-center space-x-2 mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm tracking-wider text-[#9A9FA0]">WHY CHOOSE US</span>
            <Image src="/line.svg" alt="line" width={100} height={10} className="object-contain" />
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl font-medium mb-6 text-[#FFFFFF]"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            The Creare Advantage: Elevate Your Business Strategy
          </motion.h2>

          <motion.div
            className="relative h-[300px] md:h-[400px] mb-6 block lg:hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            whileHover={{ scale: 1.02 }}
          >
            <img
              src="/assets/graph.jpg"
              alt="Business professional using tablet"
              className="object-cover rounded-md"
            />
          </motion.div>

 <div className="space-y-2 border border-[#243241] rounded-[8px]">
      {accordionItems.map((item) => {
        const isActive = activeItem === item.id;

        return (
          <div
            key={item.id}
            onMouseEnter={() => setActiveItem(item.id)}
            className={`transition-colors duration-300 rounded-[8px] border-b border-[#243241] last:border-none cursor-pointer overflow-hidden ${
              isActive
                ? "bg-[#FFC516] text-[#233140]"
                : "bg-transparent text-white hover:bg-gray-800"
            }`}
          >
            <div  className="flex justify-between p-4">
              <div className="font-medium">{item.title}</div>
              <div className="w-10 text-right font-bold">{item.id}</div>
            </div>

            <div
              className={`transition-all duration-500 ease-in-out px-4 text-sm ${
                isActive ? "max-h-40 opacity-100 pb-4" : "max-h-0 opacity-0 py-0"
              }`}
            >
              <p>{item.content}</p>
            </div>
          </div>
        );
      })}
    </div>



        </div>

        <motion.div
          ref={imageRef}
          className="relative h-[300px] md:h-[400px] lg:h-[550px] hidden lg:block"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <img
            src="/assets/graph.jpg"
            alt="Business professional using tablet"
            style={{height: "100%", width: "100%"}}
            className="object-cover rounded-md"
          />
        </motion.div>
      </div>

      {/* <motion.div
        className="w-fit p-6 absolute hidden lg:block top-[78%] left-[45%] rounded-[8px] bg-[#041424]"
        style={{
          boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        whileHover={{
          y: -5,
          boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 50px 0px #BB9BFF40, 0px -2px 15px 0px #E9DFFF60",
        }}
      >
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
                className="w-10 h-10 rounded-full border-2 border-[#DAE5F0] overflow-hidden bg-[#041424] "
                initial={{ opacity: 0, x: -10 }}
                animate={clientsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
                whileHover={{ y: -3 }}
              >
                <img src="/assets/whyChoose.jpg" alt="Client" width={40} height={40} className="object-cover" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          className="text-[#FFFFFF] text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          Trusted 1,000 Clients
        </motion.div>
      </motion.div> */}
    </section>
  )
}
