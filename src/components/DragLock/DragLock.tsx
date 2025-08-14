"use client"

import type React from "react"

import * as motion from "motion/react-client"
import { useState } from "react"
import { Icon } from "@iconify/react"

interface DragLockDirectionProps {
  /** Size of the draggable icon in pixels */
  iconSize?: number
  /** Color of the icon */
  iconColor?: string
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
  iconSize = 52,
  iconColor = "#ffffff",
  lineLength = 250,
  lineColor = "#ffffff",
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
  const iconStyle: React.CSSProperties = {
    fontSize: iconSize,
    color: iconColor,
    cursor: "grab",
    opacity: 0.5,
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

      <motion.div
        drag
        dragDirectionLock
        onDirectionLock={handleDirectionLock}
        onDragEnd={handleDragEnd}
        dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
        dragTransition={{ bounceStiffness: 500, bounceDamping: 15 }}
        dragElastic={0.2}
        whileDrag={{ cursor: "grabbing" }}
        style={{ gridArea: "1 / 1", alignSelf: "center", justifySelf: "center" }}
      >
        <Icon icon="eos-icons:abstract" style={iconStyle} />
      </motion.div>
    </div>
  )
}
