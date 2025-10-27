import { ref, onMounted, onUnmounted } from 'vue'
import { lerp, easeInOutCubic } from '@/utils/helpers'

export function useAnimationController() {
  const isAnimating = ref(false)
  const animationFrame = ref(null)

  const animate = (duration, callback, easing = easeInOutCubic) => {
    return new Promise(resolve => {
      const startTime = performance.now()
      isAnimating.value = true

      const step = currentTime => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        const easedProgress = easing(progress)

        callback(easedProgress)

        if (progress < 1) {
          animationFrame.value = requestAnimationFrame(step)
        } else {
          isAnimating.value = false
          resolve()
        }
      }

      animationFrame.value = requestAnimationFrame(step)
    })
  }

  const animateValue = (from, to, duration, callback, easing = easeInOutCubic) => {
    return animate(
      duration,
      progress => {
        const value = lerp(from, to, progress)
        callback(value)
      },
      easing
    )
  }

  const cancelAnimation = () => {
    if (animationFrame.value) {
      cancelAnimationFrame(animationFrame.value)
      animationFrame.value = null
      isAnimating.value = false
    }
  }

  const fadeIn = (element, duration = 300) => {
    element.style.opacity = '0'
    element.style.display = 'block'

    return animateValue(0, 1, duration, value => {
      element.style.opacity = value
    })
  }

  const fadeOut = (element, duration = 300) => {
    return animateValue(1, 0, duration, value => {
      element.style.opacity = value
    }).then(() => {
      element.style.display = 'none'
    })
  }

  const slideIn = (element, direction = 'left', duration = 300) => {
    const transforms = {
      left: 'translateX(-100%)',
      right: 'translateX(100%)',
      top: 'translateY(-100%)',
      bottom: 'translateY(100%)'
    }

    element.style.transform = transforms[direction]
    element.style.display = 'block'

    return animate(duration, progress => {
      element.style.transform = `${direction === 'left' || direction === 'right' ? 'translateX' : 'translateY'}(${(1 - progress) * (direction === 'left' || direction === 'top' ? -100 : 100)}%)`
    })
  }

  onUnmounted(() => {
    cancelAnimation()
  })

  return {
    isAnimating,
    animate,
    animateValue,
    cancelAnimation,
    fadeIn,
    fadeOut,
    slideIn
  }
}
