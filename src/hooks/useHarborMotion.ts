import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type MotionScope = RefObject<HTMLElement | null>

export function useHarborMotion(scope: MotionScope) {
  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        desktop: '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 900px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const conditions = context.conditions as {
          reduceMotion: boolean
          desktop: boolean
          mobile: boolean
        }

        if (conditions.reduceMotion) {
          gsap.set(
            '[data-reveal], .hero-line__inner, .story-step, .story-mobile__item',
            { clearProps: 'all' },
          )
          return
        }

        const isDesktop = conditions.desktop
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

        intro
          .from('[data-hero-kicker]', {
            y: 18,
            autoAlpha: 0,
            duration: 0.65,
          })
          .from(
            '.hero-line__inner',
            {
              yPercent: 115,
              rotateX: -10,
              duration: 1.05,
              stagger: 0.13,
              ease: 'power4.out',
            },
            '-=0.25',
          )
          .from(
            '[data-hero-copy]',
            { y: 24, autoAlpha: 0, duration: 0.75 },
            '-=0.45',
          )
          .from(
            '[data-hero-actions] > *',
            { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.1 },
            '-=0.4',
          )
          .from(
            '[data-hero-meta] > *',
            { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.05 },
            '-=0.3',
          )
          .from(
            '.hero-art__preview',
            { y: 45, autoAlpha: 0, rotateY: -7, duration: 1.15 },
            '-=0.85',
          )
          .from(
            '.harbor-core__object, .core-node',
            { scale: 0.75, autoAlpha: 0, duration: 0.8, stagger: 0.08 },
            '-=0.85',
          )
          .from(
            '.hero-float',
            { y: 20, autoAlpha: 0, duration: 0.55, stagger: 0.13 },
            '-=0.35',
          )

        gsap.to('.hero-art__preview', {
          y: isDesktop ? 82 : 28,
          rotateZ: isDesktop ? -1.2 : 0,
          scale: isDesktop ? 0.95 : 0.985,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })

        if (isDesktop) {
          gsap.to('.hero-copy', {
            y: -62,
            autoAlpha: 0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero-section',
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          })
        }

        gsap.to('.harbor-core__orbit--one', {
          rotate: 360,
          duration: 48,
          repeat: -1,
          ease: 'none',
        })

        gsap.to('.harbor-core__orbit--two', {
          rotate: -360,
          duration: 64,
          repeat: -1,
          ease: 'none',
        })

        scope.current?.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            y: 48,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 84%',
              once: true,
            },
          })
        })

        const steps = gsap.utils.toArray<HTMLElement>('.story-copy [data-story-step]')
        const routeNodes = gsap.utils.toArray<HTMLElement>('[data-story-node]')

        if (isDesktop && steps.length > 0) {
          gsap.set('.story-progress__fill', {
            scaleX: 0,
            transformOrigin: 'left center',
          })
          gsap.set(steps, { autoAlpha: 0, y: 32 })
          gsap.set(steps[0], { autoAlpha: 1, y: 0 })
          gsap.set(routeNodes, {
            autoAlpha: 0.3,
            scale: 0.88,
            transformOrigin: '50% 50%',
          })
          gsap.set(routeNodes[0], { autoAlpha: 1, scale: 1 })
          gsap.set('.story-path--active', {
            strokeDasharray: 560,
            strokeDashoffset: 560,
          })

          const story = gsap.timeline({
            scrollTrigger: {
              trigger: '.story-section',
              start: 'top top',
              end: '+=2300',
              pin: '.story-pin',
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          story
            .to(
              '.story-path--active',
              { strokeDashoffset: 0, ease: 'none', duration: 2.4 },
              0,
            )
            .to(
              '.story-progress__fill',
              { scaleX: 1, ease: 'none', duration: 2.4 },
              0,
            )
            .to(routeNodes[1], { autoAlpha: 1, scale: 1, duration: 0.25 }, 0.55)
            .to(routeNodes[2], { autoAlpha: 1, scale: 1, duration: 0.25 }, 1.45)

          steps.forEach((step, index) => {
            if (index === 0) return
            story
              .to(steps[index - 1], { autoAlpha: 0, y: -28, duration: 0.35 }, index - 0.55)
              .to(step, { autoAlpha: 1, y: 0, duration: 0.45 }, index - 0.45)
          })
        } else if (conditions.mobile) {
          scope.current?.querySelectorAll<HTMLElement>('.story-mobile__item').forEach((step) => {
            gsap.from(step, {
              y: 28,
              autoAlpha: 0,
              duration: 0.7,
              scrollTrigger: {
                trigger: step,
                start: 'top 88%',
                once: true,
              },
            })
          })
          gsap.set(routeNodes, { autoAlpha: 1, scale: 1 })
          gsap.set('.story-path--active', { strokeDasharray: 560, strokeDashoffset: 0 })
          gsap.set('.story-progress__fill', { scaleX: 1 })
        }

        gsap.fromTo(
          '.architecture-map__route span',
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.architecture-map',
              start: 'top 72%',
              end: 'bottom 60%',
              scrub: 0.7,
            },
          },
        )

        if (isDesktop) {
          const art = scope.current?.querySelector<HTMLElement>('.hero-art')
          const core = scope.current?.querySelector<HTMLElement>('.harbor-core__object')
          const preview = scope.current?.querySelector<HTMLElement>('.hero-art__preview')

          if (art && core && preview) {
            const moveCoreX = gsap.quickTo(core, 'x', { duration: 0.7, ease: 'power3.out' })
            const moveCoreY = gsap.quickTo(core, 'y', { duration: 0.7, ease: 'power3.out' })
            const movePreviewX = gsap.quickTo(preview, 'x', { duration: 0.9, ease: 'power3.out' })
            const tiltPreview = gsap.quickTo(preview, 'rotationX', { duration: 0.9, ease: 'power3.out' })

            const onPointerMove = (event: PointerEvent) => {
              const bounds = art.getBoundingClientRect()
              const x = (event.clientX - bounds.left) / bounds.width - 0.5
              const y = (event.clientY - bounds.top) / bounds.height - 0.5
              moveCoreX(x * 18)
              moveCoreY(y * 14)
              movePreviewX(x * -8)
              tiltPreview(y * -3)
            }

            const onPointerLeave = () => {
              moveCoreX(0)
              moveCoreY(0)
              movePreviewX(0)
              tiltPreview(0)
            }

            art.addEventListener('pointermove', onPointerMove)
            art.addEventListener('pointerleave', onPointerLeave)

            return () => {
              art.removeEventListener('pointermove', onPointerMove)
              art.removeEventListener('pointerleave', onPointerLeave)
            }
          }
        }

        if ('fonts' in document) {
          void document.fonts.ready.then(() => ScrollTrigger.refresh())
        }

        return undefined
      },
    )

    return () => media.revert()
  }, { scope })
}
