"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import type React from "react"

interface EnhancedScrollAnimationProps {
  children: React.ReactNode
  className?: string
  delay?: number
  animation?: "slideUp" | "slideDown" | "slideLeft" | "slideRight" | "zoomIn" | "flipIn" | "rotateIn"
  duration?: number
}

export function EnhancedScrollAnimation({
  children,
  className = "",
  delay = 0,
  animation = "slideUp",
  duration = 0.5,
}: EnhancedScrollAnimationProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  // S2: Reduced travel distances — content arrives confidently, not theatrically
  // S3: flipIn and rotateIn replaced with natural slideUp — Apple avoids rotating content on scroll
  const animations = {
    slideUp: {
      hidden: { opacity: 0, y: 24, scale: 0.98 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    slideDown: {
      hidden: { opacity: 0, y: -24, scale: 0.98 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    slideLeft: {
      hidden: { opacity: 0, x: 24, scale: 0.98 },
      visible: { opacity: 1, x: 0, scale: 1 },
    },
    slideRight: {
      hidden: { opacity: 0, x: -24, scale: 0.98 },
      visible: { opacity: 1, x: 0, scale: 1 },
    },
    zoomIn: {
      hidden: { opacity: 0, scale: 0.93 },
      visible: { opacity: 1, scale: 1 },
    },
    // S3: Toned down from -90deg flip — Apple restraint principle
    flipIn: {
      hidden: { opacity: 0, y: 20, scale: 0.98 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    // S3: Toned down from -180deg rotate — Apple restraint principle
    rotateIn: {
      hidden: { opacity: 0, y: 20, scale: 0.98 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={animations[animation]}
      // S1: Spring instead of fixed-duration ease — physically correct, interruptible
      transition={{
        type: "spring",
        bounce: 0,
        duration,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggeredContainer({
  children,
  className = "",
  staggerDelay = 0.08,
}: {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggeredItem({
  children,
  className = "",
  animation = "slideUp",
}: {
  children: React.ReactNode
  className?: string
  animation?: "slideUp" | "zoomIn" | "flipIn"
}) {
  // S1+S2: All stagger items use spring physics with reduced travel
  const animations = {
    slideUp: {
      hidden: { opacity: 0, y: 20, scale: 0.97 },
      visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0, duration: 0.45 } },
    },
    zoomIn: {
      hidden: { opacity: 0, scale: 0.92 },
      visible: { opacity: 1, scale: 1, transition: { type: "spring", bounce: 0, duration: 0.45 } },
    },
    flipIn: {
      hidden: { opacity: 0, y: 16, scale: 0.97 },
      visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0, duration: 0.45 } },
    },
  }

  return (
    <motion.div variants={animations[animation]} className={className}>
      {children}
    </motion.div>
  )
}
