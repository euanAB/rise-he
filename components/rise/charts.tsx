"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { COMPLETION_SPLIT, COHORT, DAILY, SUBJECTS, YOY, fmt } from "@/lib/demo/data"

const navy = "var(--brand-navy)"
const teal = "var(--brand-teal)"
const amber = "var(--warning)"
const red = "var(--destructive)"
const green = "var(--success)"

export function CompletionsChart() {
  return (
    <div className="h-56" role="img" aria-label="Line chart. Class of 2025 reaches 842 completions by day 30. The prior campaign reached 580.">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={DAILY} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={36} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="current" name="Class of 2025" stroke={navy} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="prior" name="Class of 2024" stroke={teal} strokeWidth={2} strokeDasharray="5 4" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function RagDonut({ redN, amberN, greenN }: { redN: number; amberN: number; greenN: number }) {
  const data = [
    { name: "Red", value: redN, fill: red },
    { name: "Amber", value: amberN, fill: amber },
    { name: "Green", value: greenN, fill: green },
  ]
  return (
    <div className="h-56" role="img" aria-label={`Doughnut. ${redN} red, ${amberN} amber, ${greenN} green.`}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={80} paddingAngle={2}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SubjectChart() {
  return (
    <div className="h-64" role="img" aria-label="Horizontal bars of progression by subject, with an illustrative benchmark at 68 percent.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={SUBJECTS} layout="vertical" margin={{ left: 16, right: 8 }}>
          <CartesianGrid stroke="var(--border)" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={(value) => `${value}%`} />
          <YAxis type="category" dataKey="subject" width={78} tick={{ fontSize: 11 }} />
          <Tooltip formatter={(value) => [`${value}%`, "Progression"]} />
          <Bar dataKey="value" name="Progression" fill={navy} radius={4} barSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function YearChart() {
  return (
    <div className="h-56" role="img" aria-label="Year over year bars for progression, skills use and future-plan fit.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={YOY}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="year" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis domain={[40, 90]} tick={{ fontSize: 11 }} tickFormatter={(value) => `${value}%`} width={36} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="progression" name="Progression" fill={navy} radius={3} />
          <Bar dataKey="skills" name="Skills use" fill={teal} radius={3} />
          <Bar dataKey="fit" name="Future-plan fit" fill={amber} radius={3} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function FunnelChart({ data }: { data: { label: string; n: number }[] }) {
  return (
    <div className="h-56" role="img" aria-label="Funnel from sent to completed.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11 }} width={40} />
          <Tooltip />
          <Bar dataKey="n" name="Graduates" fill={navy} radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function CompletionSplitChart() {
  const invited = COHORT.invited
  const data = COMPLETION_SPLIT.map((item) => ({
    label: item.label,
    caption: `${fmt(item.n)} · ${((item.n / invited) * 100).toFixed(1)}%`,
    pct: (item.n / invited) * 100,
  }))
  const fills = [navy, teal, "var(--chart-5)"]
  const summary = data.map((item) => `${item.label} ${item.caption} of invited`).join(". ")
  return (
    <div className="h-56" role="img" aria-label={summary}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 96, left: 8, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={(value) => `${value}%`} />
          <YAxis type="category" dataKey="label" width={124} tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => [`${value}% of invited`, "Completion"]} />
          <Bar dataKey="pct" name="Of invited" radius={4} barSize={18}>
            {data.map((entry, index) => (
              <Cell key={entry.label} fill={fills[index]} />
            ))}
            <LabelList dataKey="caption" position="right" style={{ fontSize: 12, fill: "var(--foreground)" }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function OriginChart() {
  const data = [
    { label: "Branded page", n: 512 },
    { label: "WhatsApp", n: 268 },
    { label: "Phone", n: 41 },
    { label: "Email assist", n: 9 },
    { label: "WhatsApp assist", n: 12 },
  ]
  return (
    <div className="h-56" role="img" aria-label="Completions by where the answer was given.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 24 }}>
          <XAxis type="number" tick={{ fontSize: 11 }} />
          <YAxis type="category" dataKey="label" width={100} tick={{ fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="n" name="Completed" fill={teal} radius={4} barSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
