"use client"

import { Area, AreaChart, ResponsiveContainer } from "recharts"

export function Sparkline({
  data,
  color = "var(--primary)",
  height = 36,
}: {
  data: number[]
  color?: string
  height?: number
}) {
  const chartData = data.map((value, i) => ({ i, value }))
  const id = `spark-${color.replace(/[^a-z0-9]/gi, "")}`

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.75}
            fill={`url(#${id})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
