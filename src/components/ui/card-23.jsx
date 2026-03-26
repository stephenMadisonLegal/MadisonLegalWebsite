import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils"; // Your shadcn/ui utility for merging classes

const ArticleCard = React.forwardRef(
  (
    {
      className,
      tag,
      date,
      title,
      description,
      imageUrl,
      imageAlt,
      location,
      ...props
    },
    ref
  ) => {
    // Animation variants for Framer Motion
    const cardVariants = {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      hover: { y: -5, scale: 1.02, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.15)" },
    };

    const imageVariants = {
      hover: { scale: 1.1 },
    };
    
    return (
      <motion.div
        ref={ref}
        className={cn(
          "flex flex-col h-full w-full max-w-sm overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm bg-white dark:bg-slate-900",
          className
        )}
        variants={cardVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        transition={{ duration: 0.3, ease: "easeInOut" }}
        {...props}
      >
        <div className="p-6 flex flex-col flex-grow">
          {/* Header section with tag and date */}
          <header className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200">
              {tag}
            </span>
            <div className="flex items-center text-xs font-semibold">
              {date && (
                <>
                  <span className="rounded-l-md bg-slate-100 px-2.5 py-1.5 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    {date.month.toUpperCase()}
                  </span>
                  <span className="rounded-r-md bg-blue-600 px-2.5 py-1.5 text-white">
                    {date.day}
                  </span>
                </>
              )}
            </div>
          </header>

          {/* Main content section */}
          <main className="space-y-2 flex-grow">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
          </main>
        </div>

        {/* Image section with location overlay */}
        <div className="relative mt-auto aspect-[16/10] overflow-hidden rounded-b-2xl rounded-t-lg shrink-0">
          <motion.img
            src={imageUrl}
            alt={imageAlt}
            className="h-full w-full object-cover"
            variants={imageVariants}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          {location && (
            <div className="absolute bottom-0 left-0 flex items-center gap-2 p-4 text-white">
              <MapPin className="h-4 w-4" />
              <div>
                <p className="text-sm font-semibold">{location.city}</p>
                <p className="text-xs">{location.country}</p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    );
  }
);
ArticleCard.displayName = "ArticleCard";

export { ArticleCard };
