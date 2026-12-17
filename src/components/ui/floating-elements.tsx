import { motion } from "framer-motion"
import { ReactNode } from "react"

interface FloatingElementProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  yOffset?: number
}

export function FloatingElement({ 
  children, 
  className = "", 
  delay = 0, 
  duration = 3,
  yOffset = 20 
}: FloatingElementProps) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-yOffset, yOffset, -yOffset],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }}
    >
      {children}
    </motion.div>
  )
}

export function ParallaxElement({ 
  children, 
  className = "",
  offset = 50 
}: {
  children: ReactNode
  className?: string
  offset?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ y: offset }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  )
}