'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from 'framer-motion';
import { useCmsStore } from '@/store/useCmsStore';

interface FloatingLeaf {
  id: string;
  src: string;
  positionClass: string;
  sizeClass: string;
  baseRotate: number;
  blurClass?: string;
  depth: number;
  floatY: number;
  floatX: number;
  rotateDelta: number;
  duration: number;
  delay: number;
}

const FLOATING_LEAVES: FloatingLeaf[] = [
  {
    id: 'tl-blur',
    src: '/images/leaves/leaf-4.png',
    positionClass: '-top-6 -left-6 sm:-top-8 sm:-left-4',
    sizeClass: 'w-28 h-40 sm:w-44 sm:h-60',
    baseRotate: 42,
    blurClass: 'blur-[3px]',
    depth: 2.2,
    floatY: 18,
    floatX: 12,
    rotateDelta: 8,
    duration: 6.2,
    delay: 0,
  },
  {
    id: 'ul-small',
    src: '/images/leaves/leaf-5.png',
    positionClass: 'top-[22%] left-[18%] sm:left-[20%]',
    sizeClass: 'w-5 h-8 sm:w-7 sm:h-11',
    baseRotate: -68,
    depth: 0.7,
    floatY: -12,
    floatX: 8,
    rotateDelta: -14,
    duration: 5.4,
    delay: 0.4,
  },
  {
    id: 'ml-blur',
    src: '/images/leaves/leaf-2.png',
    positionClass: 'top-[50%] left-[4%] sm:left-[7%]',
    sizeClass: 'w-24 h-40 sm:w-36 sm:h-56 mob-land:w-20 mob-land:h-32',
    baseRotate: 26,
    blurClass: 'blur-[2.2px]',
    depth: 1.8,
    floatY: -22,
    floatX: 14,
    rotateDelta: 10,
    duration: 7.0,
    delay: 0.2,
  },
  {
    id: 'bl-sharp',
    src: '/images/leaves/leaf-3.png',
    positionClass: '-bottom-6 left-[3%] sm:left-[4.5%]',
    sizeClass: 'w-16 h-32 sm:w-24 sm:h-44 mob-land:w-14 mob-land:h-28',
    baseRotate: -10,
    depth: 1.1,
    floatY: -14,
    floatX: 6,
    rotateDelta: 5,
    duration: 5.8,
    delay: 0.7,
  },
  {
    id: 'blc-sharp',
    src: '/images/leaves/leaf-1.png',
    positionClass: 'bottom-[3%] left-[13%] sm:left-[14%]',
    sizeClass: 'w-12 h-24 sm:w-16 sm:h-32 mob-land:hidden',
    baseRotate: -28,
    depth: 1.0,
    floatY: -16,
    floatX: -10,
    rotateDelta: -9,
    duration: 6.4,
    delay: 1.1,
  },
  {
    id: 'bc-1',
    src: '/images/leaves/leaf-4.png',
    positionClass: 'bottom-[10%] left-[25%]',
    sizeClass: 'w-8 h-14 sm:w-11 sm:h-20',
    baseRotate: 88,
    depth: 0.9,
    floatY: -18,
    floatX: 14,
    rotateDelta: 18,
    duration: 5.0,
    delay: 0.5,
  },
  {
    id: 'bc-2',
    src: '/images/leaves/leaf-5.png',
    positionClass: 'bottom-[3%] left-[38%]',
    sizeClass: 'w-6 h-10 sm:w-8 sm:h-14',
    baseRotate: -24,
    depth: 0.8,
    floatY: -12,
    floatX: -8,
    rotateDelta: 12,
    duration: 4.8,
    delay: 0.9,
  },
  {
    id: 'tr-blur',
    src: '/images/leaves/leaf-1.png',
    positionClass: 'top-[12%] right-[3%] sm:right-[4%]',
    sizeClass: 'w-24 h-40 sm:w-36 sm:h-56 mob-land:w-20 mob-land:h-32',
    baseRotate: 24,
    blurClass: 'blur-[2.4px]',
    depth: 2.0,
    floatY: 20,
    floatX: -14,
    rotateDelta: -10,
    duration: 6.6,
    delay: 0.3,
  },
  {
    id: 'br-crisp',
    src: '/images/leaves/leaf-3.png',
    positionClass: 'bottom-[14%] right-[9%] sm:right-[11%]',
    sizeClass: 'w-10 h-18 sm:w-14 sm:h-24',
    baseRotate: -38,
    blurClass: 'blur-[0.5px]',
    depth: 1.2,
    floatY: -16,
    floatX: -10,
    rotateDelta: 11,
    duration: 5.9,
    delay: 1.3,
  },
];

function LeafLayer({
  leaf,
  mouseX,
  mouseY,
  scrollYProgress,
  reducedMotion,
}: {
  leaf: FloatingLeaf;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  reducedMotion: boolean | null;
}) {
  const px = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-24 * leaf.depth, 24 * leaf.depth]),
    { stiffness: 120, damping: 20 }
  );
  const pyMouse = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [-18 * leaf.depth, 18 * leaf.depth]),
    { stiffness: 120, damping: 20 }
  );
  const pyScroll = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -90 * leaf.depth]
  );

  return (
    <motion.div
      style={
        reducedMotion
          ? undefined
          : {
              x: px,
              y: pyMouse,
            }
      }
      className={`pointer-events-none absolute z-20 ${leaf.positionClass}`}
    >
      <motion.div style={reducedMotion ? undefined : { y: pyScroll }}>
        <motion.div
          initial={
            reducedMotion
              ? { opacity: 1, rotate: leaf.baseRotate }
              : {
                  opacity: 0,
                  scale: 0.72,
                  rotate: leaf.baseRotate - 18,
                }
          }
          animate={
            reducedMotion
              ? { opacity: 1, rotate: leaf.baseRotate }
              : {
                  opacity: 1,
                  scale: 1,
                  y: [0, leaf.floatY, 0],
                  x: [0, leaf.floatX, 0],
                  rotate: [
                    leaf.baseRotate,
                    leaf.baseRotate + leaf.rotateDelta,
                    leaf.baseRotate,
                  ],
                }
          }
          transition={{
            opacity: { duration: 0.7, delay: leaf.delay * 0.25 },
            scale: { duration: 0.85, delay: leaf.delay * 0.25, ease: [0.22, 1, 0.36, 1] },
            y: {
              duration: leaf.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: leaf.delay,
            },
            x: {
              duration: leaf.duration * 1.15,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: leaf.delay * 0.5,
            },
            rotate: {
              duration: leaf.duration * 1.25,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: leaf.delay * 0.3,
            },
          }}
          className={`relative ${leaf.sizeClass} ${leaf.blurClass || ''}`}
        >
          <Image
            src={leaf.src}
            alt=""
            fill
            sizes="180px"
            className="object-contain select-none"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { brand, hero } = useCmsStore((s) => s.content);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const logoScrollY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const logoScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const logoScrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 22,
  });

  return (
    <section
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      aria-label="Nastea Hero"
      className="relative w-full min-h-[100svh] bg-white overflow-hidden select-none flex flex-col justify-between [perspective:1200px]"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(221, 233, 222, 0.28) 0%, rgba(255, 255, 255, 0) 65%)',
        }}
      />

      {hero.showFloatingLeaves &&
        FLOATING_LEAVES.map((leaf) => (
          <LeafLayer
            key={leaf.id}
            leaf={leaf}
            mouseX={mouseX}
            mouseY={mouseY}
            scrollYProgress={scrollYProgress}
            reducedMotion={prefersReduced}
          />
        ))}

      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex-1 flex flex-col items-center justify-between px-4 sm:px-8 pt-28 pb-10 sm:pb-12">
        <div className="h-4" />

        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  y: logoScrollY,
                  scale: logoScrollScale,
                  opacity: logoScrollOpacity,
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative z-30 my-auto flex flex-col items-center justify-center"
        >
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.88, y: 18 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-[290px] sm:w-[440px] md:w-[540px]"
            >
              <Image
                src={brand.logoUrl || '/images/nastea-logo.png'}
                alt={`${brand.name} — ${brand.tagline}`}
                width={1506}
                height={842}
                priority
                sizes="(max-width: 767px) 290px, 540px"
                className="w-full h-auto object-contain drop-shadow-[0_14px_30px_rgba(37,107,58,0.10)]"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          whileHover={prefersReduced ? undefined : { scale: 1.04 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          className="relative z-30 flex justify-center"
        >
          <Link
            href="#products"
            className="inline-flex items-center justify-center border border-[#02543F]/30 bg-white/85 backdrop-blur-sm px-7 py-3 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#02543F] transition-all duration-200 hover:bg-[#02543F] hover:text-[#FFE033] hover:border-[#02543F] rounded-2xl shadow-sm"
          >
            {hero.ctaLabel}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
