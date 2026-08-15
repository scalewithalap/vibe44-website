import { docsSource } from "@/lib/docs/source";
import {
  DocsPage,
  DocsTitle,
  DocsDescription,
  DocsBody,
} from "fumadocs-ui/layouts/docs/page";
import { sharedMdxComponents } from "@/mdx-components";
import { notFound } from "next/navigation";
import { DocPageActions } from "@/components/ui/DocPageActions";
import { DocSidebarCTA } from "@/components/ui/DocSidebarCTA";

async function getDeps() {
  const [fs, path] = await Promise.all([
    import(/* turbopackIgnore: true */ "fs/promises"),
    import(/* turbopackIgnore: true */ "path"),
  ]);
  return { fs, path };
}

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = docsSource.getPage(params.slug);
  if (!page) notFound();

  const MDXContent = page.data.body;

  // Read raw MDX file for copying/opening using lazy dependencies
  const { fs, path } = await getDeps();
  const absolutePath =
    page.absolutePath ?? path.join(process.cwd(), "content", page.path);
  let rawMdx = "";
  try {
    rawMdx = await fs.readFile(absolutePath, "utf-8");
  } catch (err) {
    console.error("Failed to read raw MDX file:", err);
  }

  return (
    <DocsPage
      className="xl:max-w-6xl"
      toc={page.data.toc.filter((item) => item.depth <= 3)}
      breadcrumb={{ enabled: false }}
      tableOfContent={{
        footer: <DocSidebarCTA />,
      }}
    >
      <DocsTitle className="-mt-2 sm:-mt-4 md:-mt-8 leading-tight">
        {page.data.title}
      </DocsTitle>
      <DocsDescription className="-mt-2 mb-0 leading-tight">
        {page.data.description}
      </DocsDescription>

      {/* Interactive Actions (Copy Markdown, Open In) */}
      <DocPageActions rawMdx={rawMdx} pageUrl={page.url} />

      <DocsBody>
        <MDXContent components={sharedMdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return docsSource.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = docsSource.getPage(params.slug);
  if (!page) notFound();

  const docUrl = `https://vibe44.com${page.url}`;

  return {
    title: `${page.data.title} — Vibe44 Documentation`,
    description: page.data.description,
    alternates: {
      canonical: docUrl,
    },
    openGraph: {
      title: `${page.data.title} — Vibe44 Documentation`,
      description: page.data.description,
      type: "article",
      url: docUrl,
      siteName: "Vibe44",
      images: [
        {
          url: "/og.webp",
          width: 1200,
          height: 630,
          alt: `${page.data.title} — Vibe44 Documentation`,
          type: "image/webp",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@scalewithalap",
      creator: "@scalewithalap",
      title: `${page.data.title} — Vibe44 Documentation`,
      description: page.data.description,
      images: ["/og.webp"],
    },
  };
}
