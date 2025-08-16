'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'], {
    clamp: false
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.5])

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        setScrollY(window.scrollY)
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section 
      ref={heroRef}
      className="relative h-screen max-h-[800px] overflow-hidden"
    >
      <motion.div 
        className="absolute inset-0"
        style={{ y }}
      >
        <Image 
          src="/cis3.jpg"
          alt="Invizone Class Photo"
          fill
          className="object-cover"
          priority
          quality={100}
          sizes="100vw"
        />
      </motion.div>

      <motion.div 
        className="absolute inset-0 bg-black/20"
        style={{ opacity }}
      />
    </section>
  )
}