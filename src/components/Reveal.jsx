import { motion } from 'motion/react'

export default function Reveal({ children, delay = 0, className, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
