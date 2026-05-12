"use client";

import { FaCircle } from "react-icons/fa";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiPlus, FiX } from "react-icons/fi";

const TeamMember = ({
  image,
  name,
  position,
  index,
}: {
  image: string;
  name: string;
  position: string;
  index: number;
}) => {
  const memberRef = useRef(null);
  const isInView = useInView(memberRef, { once: true, amount: 0.2 });
  const [showSocials, setShowSocials] = useState(false);

  return (
    <motion.div
      ref={memberRef}
      className="bg-[#243241] rounded-[8px] relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
    >
      <div>
        <motion.div
          className="aspect-square relative"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={image || "/placeholder.svg"}
            alt={name}
            className="object-cover grayscale rounded-[8px]"
          />
          <motion.div
            className="absolute inset-0 bg-[#FFC516] rounded-[8px]"
            initial={{ opacity: 0 }}
            whileHover={{
              opacity: 0.2,
              transition: { duration: 0.3 },
            }}
          />
        </motion.div>

        <motion.div
          className="p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
        >
          <motion.h3
            className="font-medium text-lg"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
          >
            {name}
          </motion.h3>
          <motion.p
            className="text-sm text-[#9A9FA0]"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
          >
            {position}
          </motion.p>
        </motion.div>
      </div>

      {/* Social Icons */}
      <AnimatePresence>
        {showSocials && (
          <motion.div
            className="absolute right-6 bottom-28 flex flex-col space-y-3 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.a
              href="#"
              className="bg-white p-2 rounded-full text-[#041424] hover:bg-[#FFC516] transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <FaLinkedinIn size={16} />
            </motion.a>
            <motion.a
              href="#"
              className="bg-white p-2 rounded-full text-[#041424] hover:bg-[#FFC516] transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <FaFacebookF size={16} />
            </motion.a>
            <motion.a
              href="#"
              className="bg-white p-2 rounded-full text-[#041424] hover:bg-[#FFC516] transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <FaInstagram size={16} />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <div
        className={`absolute bottom-16 right-6 bg-${showSocials ? `[#FFC516]` : `[#FFFFFF]`} rounded-full cursor-pointer p-2 text-[#041424] transition-colors duration-300`}
        onClick={() => setShowSocials(!showSocials)}
      >
        {showSocials ? <FiX size={20} /> : <FiPlus size={20} />}
      </div>
    </motion.div>
  );
};

const OurTeam = () => {
  const headerRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);

  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.1 });

  const teamMembers = [
    {
      image: "/assets/teammember3.png",
      name: "Hashir Mehmood",
      position: "Senior Consultant / GTM & Operations Focused",
    },
    {
      image: "/assets/teammember4.png",
      name: "Rai Arslan",
      position: "Strategy Architect / Growth Maverick",
    },
    {
      image: "/assets/teammember1.png",
      name: "Fizza Ali",
      position: "Senior Consultant / Strategy & Transformation Expert",
    },
    {
      image: "/assets/teammember2.png",
      name: "Sana Liaqat",
      position: "Project Manager",
    },
  ];

  return (
    <section className="bg-[#041424] text-white sidePadding py-16">
      <div className="">
        {/* Header Section */}
        <motion.div
          ref={headerRef}
          className="flex justify-center items-center space-x-2 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={
              headerInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
            }
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
          </motion.div>
          <motion.span
            className="text-sm tracking-wider text-[#9A9FA0]"
            initial={{ opacity: 0, x: -10 }}
            animate={
              headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }
            }
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            OUR TEAM
          </motion.span>
        </motion.div>

        <motion.h1
          ref={titleRef}
          className="text-2xl md:text-3xl font-medium text-center mb-12 text-[#FFFFFF]"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Strategic Solutions for Business Growth
        </motion.h1>

        {/* Team Grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {teamMembers.map((member, index) => (
            <TeamMember
              key={index}
              image={member.image}
              name={member.name}
              position={member.position}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OurTeam;
