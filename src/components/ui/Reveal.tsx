import { motion, type HTMLMotionProps } from 'framer-motion';

type Tag = 'div' | 'li' | 'section' | 'p';
type Props = HTMLMotionProps<'div'> & { delay?: number; y?: number; as?: Tag };

const tags = { div: motion.div, li: motion.li, section: motion.section, p: motion.p } as const;

/** Fades & lifts its children into view once. Use `as` to keep the right element (li inside lists, section for regions). */
export default function Reveal({ delay = 0, y = 24, as = 'div', children, ...rest }: Props) {
  const C = tags[as] as typeof motion.div;
  return (
    <C
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </C>
  );
}
