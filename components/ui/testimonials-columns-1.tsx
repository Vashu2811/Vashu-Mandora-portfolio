"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { DiaTextReveal } from "./dia-text-reveal";

export interface TestimonialItem {
  text: string;
  image: string;
  name: string;
  role: string;
  rating?: number;
}

export const testimonials: TestimonialItem[] = [
  {
    text: "This ERP revolutionized our operations, streamlining finance and inventory. The cloud-based platform keeps us productive, even remotely.",
    image: "",
    name: "Kirtan Agravat",
    role: "Software Engineer",
    rating: 5,
  },
  {
    text: "Implementing this ERP was smooth and quick. The customizable, user-friendly interface made team training effortless.",
    image: "",
    name: "Yash Vishani",
    role: "IT Engineer",
    rating: 5,
  },
  {
    text: "The support team is exceptional, guiding us through setup and providing ongoing assistance, ensuring our satisfaction.",
    image: "",
    name: "Himanshu Parmar",
    role: "Backend Developer",
    rating: 4.5,
  },
  {
    text: "This ERP's seamless integration enhanced our business operations and efficiency. Highly recommend for its intuitive interface.",
    image: "",
    name: "Aashis Shekhava",
    role: "AI Engineer",
    rating: 5,
  },
  {
    text: "Its robust features and quick support have transformed our workflow, making us significantly more efficient.",
    image: "",
    name: "Darshan Dave",
    role: "Project Manager",
    rating: 5,
  },
  {
    text: "The smooth implementation exceeded expectations. It streamlined processes, improving overall business performance.",
    image: "",
    name: "Sagar Chudasama",
    role: "Business Owner",
    rating: 5,
  },
  {
    text: "Our business functions improved with a user-friendly design and positive customer feedback.",
    image: "",
    name: "Jaydeep Mehta",
    role: "MERN Stack Developer",
    rating: 5,
  },
  {
    text: "They delivered a solution that exceeded expectations, understanding our needs and enhancing our operations.",
    image: "",
    name: "Harshal Girnara",
    role: "Sales Specialist",
    rating: 5,
  },
  {
    text: "Using this ERP, our online presence and conversions significantly improved, boosting business performance.",
    image: "",
    name: "Karan Patel",
    role: "Tech Lead",
    rating: 5,
  },
];

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}) => {
  return (
    <div className={cn("w-full max-w-[320px] shrink-0", props.className)}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 15,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, name, role, rating = 5 }, i) => (
              <Card
                className="w-full max-w-[320px] rounded-3xl border border-neutral-200/90 dark:border-neutral-800/90 bg-white/95 dark:bg-neutral-900/95 p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700 hover:-translate-y-1 group"
                key={`${index}-${i}`}
              >
                {/* Subtle Card Accent Gradient Line */}
                <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-neutral-300/40 dark:via-neutral-700/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Star Ratings */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {Array.from({ length: rating }).map((_, starIdx) => (
                    <svg
                      key={starIdx}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Quote Text */}
                <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 font-normal">
                  &quot;{text}&quot;
                </p>

                {/* User Info Row */}
                <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/60">
                  <Avatar className="h-11 w-11 shrink-0 border border-neutral-200/80 dark:border-neutral-700/80 ring-2 ring-neutral-100 dark:ring-neutral-800">
                    <AvatarImage alt={name} className="object-cover" />
                 <AvatarFallback className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 font-semibold text-xs">
  {name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase()}
</AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col min-w-0">
                    <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 tracking-tight flex items-center gap-1.5 truncate">
                      <span>{name}</span>
                      {/* Verified Badge */}
                      <svg
                        className="w-4 h-4 text-blue-500 shrink-0 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium truncate">
                      {role}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const Testimonials = () => {
  const isDark = useDarkMode();
  return (
    <section className="bg-background py-16 relative w-full overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mt-4 text-neutral-900 dark:text-neutral-100">
            What my{" "}
            {!isDark ? 
                          (<span className=" text-[#597a20] dark:text-[#fca5a5]">
                            <DiaTextReveal textColor="#597a20" text={"users"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
                          </span>) : (<span className=" text-[#597a20] dark:text-red-300">
                            <DiaTextReveal textColor="#fca5a5" text={"users"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
                          </span>)}{" "} say
          </h2>
          <p className="text-center mt-3 text-sm sm:text-base text-neutral-500 dark:text-neutral-400">
            See what my customers have to say about me.
          </p>
        </motion.div>

        {/* Bounded overflow container with cross-browser WebKit mask image for top/bottom fade blur */}
        <div
          className="flex justify-center gap-6 mt-12 max-h-[640px] overflow-hidden px-4"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          }}
        >
          <TestimonialsColumn testimonials={firstColumn} duration={18} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={19} />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
