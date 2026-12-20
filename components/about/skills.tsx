import { createElement, type CSSProperties, type ElementType, type ReactNode } from "react"
import {
  SiClaude,
  SiCss,
  SiDatabricks,
  SiEjs,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPinia,
  SiPostgresql,
  SiPython,
  SiScikitlearn,
  SiVercel,
  SiVitest,
  SiVuedotjs,
} from "react-icons/si"
import { TbMathFunction } from "react-icons/tb"
import { RiMicrosoftCopilotFill } from "react-icons/ri"
import { VscVscode } from "react-icons/vsc"
import { PiMicrosoftExcelLogoFill, PiMicrosoftPowerpointLogoFill, PiMicrosoftWordLogoFill } from "react-icons/pi"
import { Database, Drama, PenTool, Workflow } from "lucide-react"
import { cn } from "@/lib/utils"

// react-icons, lucide and our own marks all fit this shape.
type Icon = (props: { className?: string; style?: CSSProperties }) => ReactNode

/** Brand colours, lifted where the official one would vanish on the near-black page. */
type Skill = { name: string; icon: Icon; color: string }

/** Power BI has no icon in these sets either: its three rising bars stand in. */
function PowerBiMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
      <rect x="4" y="12" width="4.5" height="9" rx="1.2" opacity="0.6" />
      <rect x="9.75" y="7" width="4.5" height="14" rx="1.2" opacity="0.8" />
      <rect x="15.5" y="3" width="4.5" height="18" rx="1.2" />
    </svg>
  )
}

/** Tableau has none either: its cluster of crosses, a big one in the middle and small ones around it. */
function TableauMark({ className, style }: { className?: string; style?: CSSProperties }) {
  const plus = (x: number, y: number, arm: number, w: number) =>
    `M${x - w / 2} ${y - arm}h${w}v${arm - w / 2}h${arm - w / 2}v${w}h${-(arm - w / 2)}v${arm - w / 2}h${-w}v${-(arm - w / 2)}h${-(arm - w / 2)}v${-w}h${arm - w / 2}z`
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
      <path d={plus(12, 12, 6, 2.2)} />
      <path d={[plus(4.5, 4.5, 3, 1.4), plus(19.5, 4.5, 3, 1.4), plus(4.5, 19.5, 3, 1.4), plus(19.5, 19.5, 3, 1.4)].join("")} opacity="0.75" />
    </svg>
  )
}

/** Canva has no icon in the sets we use: a small C in its gradient stands in. */
function CanvaMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-grid place-items-center rounded-full font-sans text-[0.6em] font-bold leading-none text-white", className)}
      style={{ background: "linear-gradient(135deg,#00C4CC,#7D2AE8)" }}
    >
      C
    </span>
  )
}

export const SKILL_GROUPS: { id: string; label: string; skills: Skill[] }[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "Python", icon: SiPython, color: "#4B8BBE" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "SQL", icon: Database, color: "#38BDF8" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#3B82F6" },
    ],
  },
  {
    id: "data",
    label: "Data & analytics",
    skills: [
      { name: "pandas", icon: SiPandas, color: "#E70488" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "Databricks", icon: SiDatabricks, color: "#FF3621" },
      { name: "Power BI", icon: PowerBiMark, color: "#F2C811" },
      { name: "DAX", icon: TbMathFunction, color: "#F2C811" },
      { name: "Tableau", icon: TableauMark, color: "#E97627" },
    ],
  },
  {
    id: "web",
    label: "Web & databases",
    skills: [
      { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D" },
      { name: "Pinia", icon: SiPinia, color: "#FFD859" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#E5E7EB" },
      { name: "EJS", icon: SiEjs, color: "#B4CA65" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#00A3E0" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#5B8DD6" },
    ],
  },
  {
    id: "design",
    label: "Design",
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Canva", icon: CanvaMark, color: "#00C4CC" },
      { name: "Claude Design", icon: SiClaude, color: "#D97757" },
      { name: "UI/UX", icon: PenTool, color: "#F59E0B" },
    ],
  },
  {
    id: "office",
    label: "Office",
    skills: [
      { name: "PowerPoint", icon: PiMicrosoftPowerpointLogoFill, color: "#E3683E" },
      { name: "Excel", icon: PiMicrosoftExcelLogoFill, color: "#21A366" },
      { name: "Word", icon: PiMicrosoftWordLogoFill, color: "#4A8AE6" },
    ],
  },
  {
    id: "tools",
    label: "Developer tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#E5E7EB" },
      { name: "Jira", icon: SiJira, color: "#2684FF" },
      { name: "Vercel", icon: SiVercel, color: "#E5E7EB" },
      { name: "Power Automate", icon: Workflow, color: "#3B82F6" },
      { name: "Claude Code", icon: SiClaude, color: "#D97757" },
      { name: "Copilot agents", icon: RiMicrosoftCopilotFill, color: "#38BDF8" },
      { name: "VS Code", icon: VscVscode, color: "#3B9EEA" },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    skills: [
      { name: "Vitest", icon: SiVitest, color: "#FCC72B" },
      { name: "Playwright", icon: Drama, color: "#2EAD33" },
    ],
  },
]

/** Every skill by name, for pieces (like the git graph) that pick out single skills. */
export const SKILLS_BY_NAME = Object.fromEntries(SKILL_GROUPS.flatMap((g) => g.skills.map((s) => [s.name, s])))

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const skill = SKILLS_BY_NAME[name]
  if (!skill) return null
  return createElement(skill.icon as ElementType, { className, style: { color: skill.color } })
}

/** Skill groups as labelled rows of logo chips. Pass `ids` to show only some groups. */
export function SkillGroups({ ids, className }: { ids?: string[]; className?: string }) {
  const groups = ids ? SKILL_GROUPS.filter((g) => ids.includes(g.id)) : SKILL_GROUPS
  return (
    <div className={cn("space-y-2.5 md:space-y-6", className)}>
      {groups.map((group) => (
        <div key={group.id}>
          <h3 className="mb-1 font-serif text-[13px] font-semibold text-white md:mb-3 md:text-lg xl:text-xl">{group.label}</h3>
          <ul className="flex flex-wrap gap-1.5 md:gap-2">
            {group.skills.map(({ name, icon: Icon, color }) => (
              <li
                key={name}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/80 md:gap-2 md:px-3 md:py-1.5 md:text-sm xl:text-[15px]"
              >
                {createElement(Icon as ElementType, { className: "size-3 shrink-0 md:size-4", style: { color } })}
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
