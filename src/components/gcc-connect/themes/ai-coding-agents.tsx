import type { ThemeDetail } from "@/views/gcc-connect/ThemePage";

/** Code diff under review: the hero artwork for the AI coding agents theme. */
const CodeReviewArt = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 560 460" className={className}>
    <rect x="20" y="20" width="440" height="400" rx="16" fill="#1F232B" stroke="#2E3440" />
    <rect x="20" y="20" width="440" height="44" rx="16" fill="#262B34" />
    <rect x="20" y="48" width="440" height="16" fill="#262B34" />
    <circle cx="46" cy="42" r="6" fill="#3B4250" />
    <circle cx="66" cy="42" r="6" fill="#3B4250" />
    <circle cx="86" cy="42" r="6" fill="#3B4250" />
    <rect x="120" y="34" width="120" height="16" rx="8" fill="#323844" />
    <g fontSize="12" fill="#5E6672" fontFamily="monospace">
      <text x="60" y="98">1</text>
      <text x="60" y="124">2</text>
      <text x="60" y="150">3</text>
      <text x="60" y="176">4</text>
      <text x="60" y="202">5</text>
      <text x="60" y="228">6</text>
      <text x="60" y="254">7</text>
      <text x="60" y="280">8</text>
      <text x="60" y="306">9</text>
      <text x="60" y="332">10</text>
      <text x="60" y="358">11</text>
      <text x="60" y="384">12</text>
      <text x="60" y="410">13</text>
    </g>
    <rect x="92" y="89" width="150" height="8" rx="4" fill="#3B4250" />
    <rect x="252" y="89" width="60" height="8" rx="4" fill="#0077C7" opacity="0.7" />
    <rect x="116" y="115" width="210" height="8" rx="4" fill="#3B4250" />
    {/* Removed lines */}
    <rect x="36" y="133" width="408" height="26" fill="#3A1C1C" />
    <text x="47" y="150" fontSize="14" fill="#F87171" fontFamily="monospace">-</text>
    <rect x="116" y="141" width="170" height="8" rx="4" fill="#8A3B3B" />
    <rect x="36" y="159" width="408" height="26" fill="#3A1C1C" />
    <text x="47" y="176" fontSize="14" fill="#F87171" fontFamily="monospace">-</text>
    <rect x="116" y="167" width="120" height="8" rx="4" fill="#8A3B3B" />
    {/* Added lines */}
    <rect x="36" y="185" width="408" height="26" fill="#123A2A" />
    <text x="46" y="202" fontSize="14" fill="#4ADE80" fontFamily="monospace">+</text>
    <rect x="116" y="193" width="230" height="8" rx="4" fill="#2F8F5B" />
    <rect x="36" y="211" width="408" height="26" fill="#123A2A" />
    <text x="46" y="228" fontSize="14" fill="#4ADE80" fontFamily="monospace">+</text>
    <rect x="116" y="219" width="190" height="8" rx="4" fill="#2F8F5B" />
    <rect x="36" y="237" width="408" height="26" fill="#123A2A" />
    <text x="46" y="254" fontSize="14" fill="#4ADE80" fontFamily="monospace">+</text>
    <rect x="140" y="245" width="140" height="8" rx="4" fill="#2F8F5B" />
    <rect x="116" y="271" width="90" height="8" rx="4" fill="#3B4250" />
    <rect x="92" y="297" width="40" height="8" rx="4" fill="#3B4250" />
    <rect x="92" y="349" width="170" height="8" rx="4" fill="#3B4250" />
    <rect x="116" y="375" width="200" height="8" rx="4" fill="#3B4250" />
    <rect x="116" y="401" width="130" height="8" rx="4" fill="#3B4250" />
    <rect x="256" y="401" width="60" height="8" rx="4" fill="#0077C7" opacity="0.7" />
    {/* Review approval card */}
    <g>
      <rect x="300" y="300" width="240" height="132" rx="14" fill="#FFFFFF" />
      <circle cx="330" cy="332" r="14" fill="#FFA940" />
      <path d="M324 332l4 4 8-8" stroke="#0C0E12" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="354" y="324" width="120" height="8" rx="4" fill="#0C0E12" />
      <rect x="354" y="338" width="80" height="6" rx="3" fill="#9AA3AF" />
      <rect x="320" y="366" width="200" height="6" rx="3" fill="#DDE3EA" />
      <rect x="320" y="380" width="160" height="6" rx="3" fill="#DDE3EA" />
      <rect x="320" y="400" width="86" height="20" rx="10" fill="#0077C7" />
      <rect x="414" y="400" width="70" height="20" rx="10" fill="none" stroke="#C5CED8" />
    </g>
  </svg>
);

export const AI_CODING_AGENTS: ThemeDetail = {
  slug: "ai-coding-agents",
  titleLead: "AI coding agents: ",
  titleHighlight: "what really gets faster",
  intro:
    "Every engineering head is being asked how much faster AI really makes their teams. This room compares notes on what has changed and what has not.",
  Art: CodeReviewArt,
  room: "Software engineering leaders, Head level and above",
  dates: "To be announced",
  questions: [
    { question: "Where have coding agents cut delivery time?", detail: "And where they have not, once review and rework are counted." },
    { question: "How do you measure the gain?", detail: "Speed, quality or cost, and which number your head office accepts." },
    { question: "What changes for hiring and team size?", detail: "Junior roles, code review and how teams are shaped." },
    { question: "Who owns the code?", detail: "Security, licensing and what legal will sign off." },
  ],
  quote: {
    text: "A great experience. I have already shared the insights with my team.",
    name: "Sambhavi Nandakumar",
    context: "guest at the Thoughtworks roundtable in Bengaluru",
  },
  hostPitch:
    "If you sell application or AI services, these are your buyers. You host the conversation and we bring the engineering leaders.",
};
