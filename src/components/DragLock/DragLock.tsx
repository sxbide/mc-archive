"use client"

import type React from "react"

import * as motion from "motion/react-client"
import { useState } from "react"



interface DragLockDirectionProps {
  /** Width of the draggable box in pixels */
  boxSize?: number
  /** Color of the box border */
  boxColor?: string
  /** Background color of the box */
  boxBackground?: string
  /** Length of the direction indicator lines in pixels */
  lineLength?: number
  /** Color of the direction indicator lines */
  lineColor?: string
  /** Opacity of inactive lines */
  inactiveOpacity?: number
  /** Opacity of active lines */
  activeOpacity?: number
  /** Custom className for the container */
  className?: string
  /** Callback when drag direction is locked */
  onDirectionLock?: (direction: "x" | "y") => void
  /** Callback when drag ends */
  onDragEnd?: () => void
}

export default function DragLockDirection({
  boxSize = 52,
  boxColor = "#ffffff",
  boxBackground = "rgba(255, 255, 255, 0.12)",
  lineLength = 240,
  lineColor = "#ffffffff",
  inactiveOpacity = 0.3,
  activeOpacity = 1,
  className = "",
  onDirectionLock,
  onDragEnd,
}: DragLockDirectionProps) {
  const [activeDirection, setActiveDirection] = useState<"x" | "y" | null>(null)

  const handleDirectionLock = (direction: "x" | "y") => {
    setActiveDirection(direction)
    onDirectionLock?.(direction)
  }

  const handleDragEnd = () => {
    setActiveDirection(null)
    onDragEnd?.()
  }

  const boxStyle: React.CSSProperties = {
    width: boxSize,
    height: boxSize,
    border: `1px solid ${boxColor}`,
    backgroundColor: boxBackground,
    cursor: "grab",
  }

  const horizontalLineStyle: React.CSSProperties = {
    width: lineLength,
    height: 1,
    borderTop: `1px dashed ${lineColor}`,
    pointerEvents: "none",
    gridArea: "1 / 1",
    alignSelf: "center",
    justifySelf: "center",
  }

  const verticalLineStyle: React.CSSProperties = {
    width: 1,
    height: lineLength,
    borderLeft: `1px dashed ${lineColor}`,
    pointerEvents: "none",
    gridArea: "1 / 1",
    alignSelf: "center",
    justifySelf: "center",
  }

  const containerStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr",
    gridTemplateRows: "1fr",
  }

  return (
    <div className={className} style={containerStyle}>
      {/* Horizontal line */}
      <motion.div
        initial={false}
        animate={{ opacity: activeDirection === "x" ? activeOpacity : inactiveOpacity }}
        transition={{ duration: 0.1 }}
        style={horizontalLineStyle}
      />

      {/* Vertical line */}
      <motion.div
        initial={false}
        animate={{ opacity: activeDirection === "y" ? activeOpacity : inactiveOpacity }}
        transition={{ duration: 0.1 }}
        style={verticalLineStyle}
      />

      {/* Draggable box */}
      <motion.div
        drag
        dragDirectionLock
        onDirectionLock={handleDirectionLock}
        onDragEnd={handleDragEnd}
        dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
        dragTransition={{ bounceStiffness: 500, bounceDamping: 15 }}
        dragElastic={0.2}
        whileDrag={{ cursor: "grabbing" }}
        style={{ ...boxStyle, gridArea: "1 / 1", alignSelf: "center", justifySelf: "center" }}
      />
    </div>
  )
}
