import { AI_CODING_AGENTS } from "@/components/gcc-connect/themes/ai-coding-agents";
import ThemePage from "@/views/gcc-connect/ThemePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/gcc-connect/themes/ai-coding-agents");

const AiCodingAgentsTheme = () => <ThemePage theme={AI_CODING_AGENTS} />;

export default AiCodingAgentsTheme;
