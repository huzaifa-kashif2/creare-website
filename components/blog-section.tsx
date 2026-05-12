"use client";

import { useRef } from "react";
import Link from "next/link";
import { FaCircle } from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import { IoTimeOutline } from "react-icons/io5";
import { PiUserCircleLight } from "react-icons/pi";
// interface BlogPostProps {
//   image: string
//   date: string
//   title: string
//   excerpt: string
//   slug: string
// }

// const BlogPost = ({ image, date, title, excerpt, slug }: BlogPostProps) => {
//   const postRef = useRef(null)
//   const isInView = useInView(postRef, { once: true, amount: 0.3 })

//   return (
//     <motion.div
//       ref={postRef}
//       className="flex flex-col border-b-2 border-gray-600"
//       initial={{ opacity: 0, y: 50 }}
//       animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
//       transition={{ duration: 0.5 }}
//       whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
//     >
//         <div className="relative h-48 md:h-56 w-full mb-4 overflow-hidden">
//              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.5 }} className="h-full w-full">
//                <img src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
//              </motion.div>
//            </div>
//       <motion.div
//         className="text-[12px] text-[#9A9FA0] mb-2 border-b-2 border-gray-600 pb-2"
//         initial={{ opacity: 0 }}
//         animate={isInView ? { opacity: 1 } : { opacity: 0 }}
//         transition={{ duration: 0.3, delay: 0.2 }}
//       >
//         {date}
//       </motion.div>
//       <motion.h3
//         className="text-xl font-medium text-[#FFFFFF] mb-2"
//         initial={{ opacity: 0 }}
//         animate={isInView ? { opacity: 1 } : { opacity: 0 }}
//         transition={{ duration: 0.3, delay: 0.3 }}
//       >
//         {title}
//       </motion.h3>
//       <motion.p
//         className="text-sm text-[#9A9FA0] mb-4"
//         initial={{ opacity: 0 }}
//         animate={isInView ? { opacity: 1 } : { opacity: 0 }}
//         transition={{ duration: 0.3, delay: 0.4 }}
//       >
//         {excerpt}
//       </motion.p>
//       <motion.div
//         className="flex items-center justify-center"
//         initial={{ opacity: 0 }}
//         animate={isInView ? { opacity: 1 } : { opacity: 0 }}
//         transition={{ duration: 0.3, delay: 0.5 }}
//       >
//         <motion.div whileHover={{ scale: 1.1, color: "#FFC516" }} transition={{ duration: 0.2 }}>
//           <Link
//             href={`/blog/${slug}`}
//             className="text-[#FFFFFF] text-center m-auto hover:text-yellow-400 transition-colors text-sm"
//           >
//             Read More
//           </Link>
//         </motion.div>
//       </motion.div>
//     </motion.div>
//   )
// }

export default function BlogSection() {
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.1 });

  const blogPosts = [
    {
      image: "/assets/blog-featured.jpg",
      date: "29 April 2024",
      title: "Estate Planning Essentials: Protecting Your Legacy",
      excerpt:
        "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "diversification-investment-portfolios",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/log-main.jpg",
      date: "29 April 2024",
      title: "The Impact Of Inflation on Savings and Investments",
      excerpt:
        "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "inflation-impact-savings-investments",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "29 April 2024",
      title: "The Impact Of Inflation on Savings and Investments",
      excerpt:
        "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "estate-planning-essentials",
      author: "By Creare’s Team",
    },
  ];

  return (
    <section
      style={{ paddingTop: "0px", paddingBottom: "70px" }}
      className="bg-[#041424]  text-white sidePadding"
    >
      <div>
        <motion.div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-10"
          initial={{ opacity: 0, y: 50 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <motion.div
              className="flex items-center space-x-2 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={
                headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
              }
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
              <span className="text-sm tracking-wider text-[#9A9FA0]">
                BLOGS & ARTICLES
              </span>
            </motion.div>
            <motion.h2
              className="text-3xl md:text-4xl font-medium text-[#FFFFFF]"
              initial={{ opacity: 0, x: -20 }}
              animate={
                headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
              }
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Insights & Updates: Explore Creare's Blog
            </motion.h2>
          </div>
          {/* <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <Link
              href="/insights-blogs"
              style={{ marginTop: "1.5rem" }}
              className="text-[#FFC516] mt-4 md:mt-0 underline"
            >
              See All Articles
            </Link>
          </motion.div> */}
        </motion.div>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16"
          initial={{ opacity: 0, y: 50 }}
          animate={gridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {blogPosts.map((post, index) => (
            <BlogCard
              image={post.image}
              date={post.date}
              title={post.title}
              author={post.author}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface BlogCardProps {
  image: string;
  date: string;
  author: string;
  title: string;
}

export function BlogCard({ image, date, author, title }: BlogCardProps) {
  return (
    <motion.div
      className="rounded-lg mb-5 md:mb-7 lg:lg-0 relative shadow-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-44 sm:h-52 md:h-56 lg:h-60 xl:h-72 object-cover rounded-t-lg"
        />

        <div
          className="group absolute left-1/2 w-[90%] sm:w-[85%] md:w-[90%] lg:w-[85%] transform -translate-x-1/2 translate-y-1/2 bg-white p-4 sm:p-5 md:p-7 rounded-md shadow-lg transition-all duration-1000 hover:bg-[#FFC516] hover:text-white"
          style={{ bottom: 0 }}
        >
          <div className="flex flex-wrap items-center justify-between text-[10px] sm:text-xs md:text-sm text-gray-500 group-hover:text-white mb-3 gap-x-4 gap-y-2">
            <div className="flex items-center">
              <IoTimeOutline className="w-4 h-4 mr-1" />
              <span>{date}</span>
            </div>
            <div className="flex items-center">
              <PiUserCircleLight className="w-4 h-4 mr-1" />
              <span>{author}</span>
            </div>
          </div>

          <h3 className="text-sm sm:text-base md:text-lg leading-6 font-semibold text-gray-800 group-hover:text-white mb-3">
            {title}
          </h3>

          <Link href={`/insights-blogs`}>
            <motion.div className="text-xs sm:text-sm font-bold cursor-pointer text-[#FFC516] group-hover:text-white underline transition-colors">
              Read More
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
