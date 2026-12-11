import { notFound } from "next/navigation";
import { THEMES } from "@/components/gcc-connect/themes";
import { themeMetadata } from "@/lib/seo";
import ThemePage from "@/views/gcc-connect/ThemePage";

type Params = { params: Promise<{ slug: string }> };

// One static page per theme; any other slug is a 404.
export const dynamicParams = false;

export const generateStaticParams = () => THEMES.map(({ slug }) => ({ slug }));

const findTheme = async (params: Params["params"]) => {
  const { slug } = await params;
  return THEMES.find((theme) => theme.slug === slug);
};

export const generateMetadata = async ({ params }: Params) => {
  const theme = await findTheme(params);
  return theme ? themeMetadata(theme) : {};
};

const ThemeRoute = async ({ params }: Params) => {
  const theme = await findTheme(params);
  if (!theme) notFound();
  return <ThemePage theme={theme} />;
};

export default ThemeRoute;
