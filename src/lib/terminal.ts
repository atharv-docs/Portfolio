import { portfolio } from "@/data/portfolio";

export const TERMINAL_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "achievements",
  "experience",
  "education",
  "lab",
  "contact",
  "open",
  "clear",
] as const;

export type TerminalAction =
  | { type: "clear" }
  | { type: "navigate"; href: string };

export interface TerminalResult {
  lines: string[];
  action?: TerminalAction;
  isError?: boolean;
}

export function executeTerminalCommand(rawInput: string): TerminalResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { lines: [] };
  }

  const [commandToken, ...args] = trimmed.split(/\s+/);
  const cmd = commandToken.toLowerCase();

  switch (cmd) {
    case "help":
      return {
        lines: [
          "Available commands:",
          `  ${TERMINAL_COMMANDS.filter((c) => c !== "open").join("  ")}`,
          "  open <project-slug>   Navigate to a project detail page",
          "",
          "Shortcuts: Up/Down history · Tab autocomplete · Ctrl/Cmd+K or ` to toggle drawer",
        ],
      };

    case "about":
      return {
        lines: [
          `${portfolio.identity.name} — ${portfolio.identity.role}`,
          portfolio.about.lead,
          ...portfolio.about.paragraphs,
          `Focus: ${portfolio.about.focusAreas.join(" · ")}`,
        ],
      };

    case "projects":
      return {
        lines: [
          "Projects (use `open <project-slug>` to view details):",
          ...portfolio.projects.map(
            (p) => `  ${p.slug.padEnd(20, " ")} ${p.title} — ${p.summary}`
          ),
        ],
      };

    case "skills":
      return {
        lines: portfolio.skills.map(
          (group) =>
            `${group.category}: ${group.items.map((item) => item.name).join(", ")}`
        ),
      };

    case "achievements":
      return {
        lines: portfolio.achievements.map((item) => {
          const prefix = item.featured ? "[TIER-1]" : "[AWARD] ";
          const year = item.year ? ` (${item.year})` : "";
          return `${prefix} ${item.title}${year} — ${item.recognition}: ${item.description}`;
        }),
      };

    case "experience":
      return {
        lines: portfolio.experience.map(
          (exp) => `${exp.organization} — ${exp.role}: ${exp.description}`
        ),
      };

    case "education":
      return {
        lines: portfolio.education.flatMap((edu) => [
          `${edu.institution} — ${edu.degree} (${edu.status})`,
          `Interests: ${edu.interests.join(", ")}`,
          `Highlights: ${edu.highlights.join(" · ")}`,
        ]),
      };

    case "lab":
      return {
        lines: portfolio.lab.map(
          (item) => `[${item.status.toUpperCase()}] ${item.title} — ${item.focus}`
        ),
      };

    case "contact":
      return {
        lines: [
          `Email:    ${portfolio.identity.email}`,
          `GitHub:   ${portfolio.identity.githubUrl}`,
          `LinkedIn: ${portfolio.identity.linkedinUrl}`,
        ],
      };

    case "clear":
      return {
        lines: [],
        action: { type: "clear" },
      };

    case "open": {
      const slug = args[0]?.toLowerCase();
      const validSlugs = portfolio.projects.map((p) => p.slug);

      if (!slug) {
        return {
          isError: true,
          lines: [
            "Usage: open <project-slug>",
            `Available slugs: ${validSlugs.join(", ")}`,
          ],
        };
      }

      const match = portfolio.projects.find((p) => p.slug === slug);
      if (!match) {
        return {
          isError: true,
          lines: [
            `Project "${slug}" not found.`,
            `Available slugs: ${validSlugs.join(", ")}`,
          ],
        };
      }

      return {
        lines: [`Opening /projects/${match.slug} (${match.title})...`],
        action: { type: "navigate", href: `/projects/${match.slug}` },
      };
    }

    default:
      return {
        isError: true,
        lines: [
          `Command not found: ${commandToken}. Type "help" to list available commands.`,
        ],
      };
  }
}

function longestCommonPrefix(values: string[]): string {
  if (values.length === 0) return "";
  let prefix = values[0];
  for (let i = 1; i < values.length; i++) {
    while (!values[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return "";
    }
  }
  return prefix;
}

export function autocompleteTerminalInput(rawInput: string): {
  completed: string;
  suggestions: string[];
} {
  const hasTrailingSpace = /\s$/.test(rawInput);
  const trimmed = rawInput.trimStart();

  if (!trimmed) {
    return { completed: rawInput, suggestions: [...TERMINAL_COMMANDS] };
  }

  const openPrefixMatch = /^open\s+(.*)$/i.exec(trimmed);
  if (openPrefixMatch || (trimmed.toLowerCase() === "open" && hasTrailingSpace)) {
    const partialSlug = (openPrefixMatch?.[1] ?? "").toLowerCase();
    const slugs = portfolio.projects.map((p) => p.slug);
    const matches = slugs.filter((s) => s.startsWith(partialSlug)).sort();
    if (matches.length === 1) {
      return { completed: `open ${matches[0]}`, suggestions: matches };
    }
    const common = longestCommonPrefix(matches);
    return {
      completed: common.length > partialSlug.length ? `open ${common}` : rawInput,
      suggestions: matches,
    };
  }

  const lower = trimmed.toLowerCase();
  const matches = TERMINAL_COMMANDS.filter((cmd) => cmd.startsWith(lower)).sort();
  if (matches.length === 1) {
    return {
      completed: matches[0] === "open" ? "open " : matches[0],
      suggestions: matches,
    };
  }

  const common = longestCommonPrefix([...matches]);
  return {
    completed: common.length > lower.length ? common : rawInput,
    suggestions: [...matches],
  };
}
