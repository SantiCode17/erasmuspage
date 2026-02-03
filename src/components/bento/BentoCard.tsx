import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  colSpan?: 1 | 2;
  rowSpan?: 1 | 2;
  delay?: number;
  hover?: boolean;
}

const BentoCard = ({
  children,
  className = '',
  colSpan = 1,
  rowSpan = 1,
  delay = 0,
  hover = true,
}: BentoCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className={clsx(
        'bento-card',
        colSpan === 2 && 'md:col-span-2',
        rowSpan === 2 && 'md:row-span-2',
        hover && 'cursor-pointer',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default BentoCard;
