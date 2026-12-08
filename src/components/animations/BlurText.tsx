import React from 'react';
import { motion } from 'framer-motion';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  className = '',
  animateBy = 'words',
  direction: _direction = 'top',
}) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {elements.map((element, index) => (
        <React.Fragment key={index}>
          <motion.span
            initial={false}
            whileInView={{
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
            }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{
              duration: 0.5,
              delay: (index * delay) / 1000,
              ease: [0.2, 0.65, 0.3, 0.9],
            }}
            className={animateBy === 'words' ? 'mr-1.5 inline-block' : 'inline-block'}
          >
            {element}
          </motion.span>
          {animateBy === 'words' && index < elements.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};
