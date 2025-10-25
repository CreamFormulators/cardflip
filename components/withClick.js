// components/withClick.js
import { motion, useSpring } from "framer-motion"
import React, { useState, useRef, useEffect } from "react"

// Spring animation parameters
const spring = { type: "spring", stiffness: 300, damping: 40 }

/**
 * withClick HOC: wraps a component so it behaves as the 3D flip card.
 * Expects wrapped Component to accept a prop `variant="Front"|"Back"`.
 */
export default function withClick(Component) {
  return function Wrapped(props) {
    const [isFlipped, setIsFlipped] = useState(false)
    const [rotateXaxis, setRotateXaxis] = useState(0)
    const [rotateYaxis, setRotateYaxis] = useState(0)
    const ref = useRef(null)

    const handleClick = () => setIsFlipped((p) => !p)

    const handleMouseMove = (event) => {
      const element = ref.current
      if (!element) return
      const elementRect = element.getBoundingClientRect()
      const elementWidth = elementRect.width
      const elementHeight = elementRect.height
      const elementCenterX = elementWidth / 2
      const elementCenterY = elementHeight / 2
      const mouseX = event.clientY - elementRect.y - elementCenterY
      const mouseY = event.clientX - elementRect.x - elementCenterX
      const degreeX = (mouseX / elementWidth) * 20
      const degreeY = (mouseY / elementHeight) * 20
      setRotateXaxis(degreeX)
      setRotateYaxis(degreeY)
    }

    const handleMouseEnd = () => {
      setRotateXaxis(0)
      setRotateYaxis(0)
    }

    const dx = useSpring(0, spring)
    const dy = useSpring(0, spring)

    useEffect(() => {
      dx.set(-rotateXaxis)
      dy.set(rotateYaxis)
    }, [rotateXaxis, rotateYaxis, dx, dy])

    return (
      <motion.div
        onClick={handleClick}
        transition={spring}
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
          width: props.width || "300px",
          height: props.height || "200px",
          cursor: "pointer"
        }}
      >
        <motion.div
          ref={ref}
          whileHover={{ scale: 1.05 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseEnd}
          transition={spring}
          style={{ width: "100%", height: "100%", rotateX: dx, rotateY: dy, position: "relative" }}
        >
          <div style={{ perspective: "1200px", transformStyle: "preserve-3d", width: "100%", height: "100%" }}>
            <motion.div
              animate={{ rotateY: isFlipped ? -180 : 0 }}
              transition={spring}
              style={{ width: "100%", height: "100%", zIndex: isFlipped ? 0 : 1, backfaceVisibility: "hidden", position: "absolute" }}
            >
              <Component {...props} variant="Front" style={{ width: "100%", height: "100%" }} />
            </motion.div>

            <motion.div
              initial={{ rotateY: 180 }}
              animate={{ rotateY: isFlipped ? 0 : 180 }}
              transition={spring}
              style={{ width: "100%", height: "100%", zIndex: isFlipped ? 1 : 0, backfaceVisibility: "hidden", position: "absolute" }}
            >
              <Component {...props} variant="Back" style={{ width: "100%", height: "100%" }} />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    )
  }
}