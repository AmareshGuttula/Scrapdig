import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedSection } from '@/components/ui/animated-section';

export const FAQ = ({ 
  title = "ScrapDig FAQs",
  subtitle = "Have Questions?",
  categories,
  faqData,
  className,
  ...props 
}: any) => {
  const categoryKeys = Object.keys(categories);
  const [selectedCategory, setSelectedCategory] = useState(categoryKeys[0]);

  return (
    <section 
      className={cn(
        "relative overflow-hidden py-16 md:py-24 px-4 text-foreground",
        className
      )}
      {...props}
    >
      <div className="max-w-[1200px] mx-auto">
        <FAQHeader title={title} subtitle={subtitle} />
        <AnimatedSection>
          <FAQTabs 
            categories={categories}
            selected={selectedCategory} 
            setSelected={setSelectedCategory} 
          />
          <FAQList 
            faqData={faqData}
            selected={selectedCategory} 
          />
        </AnimatedSection>
      </div>
    </section>
  );
};

const FAQHeader = ({ title, subtitle }: any) => (
  <AnimatedSection className="relative z-10 flex flex-col items-center justify-center text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold bg-brand/10 text-brand border border-brand/20 mb-6"
    >
      {subtitle}
    </motion.div>
    <h2 className="mb-12 text-3xl md:text-5xl font-bold tracking-tight text-foreground">
      {title}
    </h2>
    <span className="absolute -top-[150px] left-[50%] z-0 h-[300px] w-[500px] -translate-x-[50%] rounded-full bg-brand/10 blur-[100px] pointer-events-none" />
  </AnimatedSection>
);

const FAQTabs = ({ categories, selected, setSelected }: any) => (
  <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 md:gap-4">
    {Object.entries(categories).map(([key, label]: any) => (
      <button
        key={key}
        onClick={() => setSelected(key)}
        className={cn(
          "relative overflow-hidden whitespace-nowrap rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors duration-500",
          selected === key
            ? "border-brand text-white shadow-[0_0_20px_rgba(34,197,94,0.3)]"
            : "border-brand/20 bg-white/50 dark:bg-[rgba(255,255,255,0.03)] text-muted-foreground hover:text-foreground hover:border-brand/40"
        )}
      >
        <span className="relative z-10">{label}</span>
        <AnimatePresence>
          {selected === key && (
            <motion.span
              layoutId="faqTabIndicator"
              className="absolute inset-0 z-0 bg-brand"
            />
          )}
        </AnimatePresence>
      </button>
    ))}
  </div>
);

const FAQList = ({ faqData, selected }: any) => (
  <div className="mx-auto mt-12 max-w-[800px]">
    <AnimatePresence mode="wait">
      {Object.entries(faqData).map(([category, questions]: any) => {
        if (selected === category) {
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
              className="space-y-4"
            >
              {questions.map((faq: any, index: number) => (
                <FAQItem key={index} {...faq} />
              ))}
            </motion.div>
          );
        }
        return null;
      })}
    </AnimatePresence>
  </div>
);

const FAQItem = ({ question, answer }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      animate={isOpen ? "open" : "closed"}
      className={cn(
        "rounded-[20px] border transition-all duration-300 overflow-hidden",
        isOpen 
          ? "bg-white/80 dark:bg-[rgba(255,255,255,0.08)] border-brand/30 shadow-[0_8px_24px_rgba(0,0,0,0.1)]" 
          : "bg-white/60 dark:bg-[rgba(255,255,255,0.03)] border-brand/10 dark:border-white/5 hover:bg-white/70 dark:hover:bg-[rgba(255,255,255,0.05)] hover:border-brand/20"
      )}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-4 p-6 text-left"
      >
        <span
          className={cn(
            "text-lg font-bold tracking-tight transition-colors",
            isOpen ? "text-brand" : "text-foreground"
          )}
        >
          {question}
        </span>
        <motion.span
          variants={{
            open: { rotate: "45deg" },
            closed: { rotate: "0deg" },
          }}
          transition={{ duration: 0.2, type: "spring", stiffness: 300, damping: 20 }}
          className={cn(
            "flex shrink-0 items-center justify-center w-8 h-8 rounded-full bg-brand/10 transition-colors",
            isOpen ? "bg-brand text-white" : "text-brand"
          )}
        >
          <Plus className="h-5 w-5" />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ 
          height: isOpen ? "auto" : "0px", 
          opacity: isOpen ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed">
          {answer}
        </div>
      </motion.div>
    </motion.div>
  );
};
