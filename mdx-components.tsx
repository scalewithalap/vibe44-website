import defaultMdxComponents from "fumadocs-ui/mdx";
import { Callout } from "fumadocs-ui/components/callout";

if (typeof global !== "undefined") {
  (global as typeof globalThis & { YYYY?: number }).YYYY =
    new Date().getFullYear();
}
if (typeof globalThis !== "undefined") {
  (globalThis as typeof globalThis & { YYYY?: number }).YYYY =
    new Date().getFullYear();
}
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Card, Cards } from "fumadocs-ui/components/card";
import {
  Files,
  Folder as FumadocsFolder,
  File as FumadocsFile,
} from "fumadocs-ui/components/files";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import Link from "next/link";
import type { ComponentProps } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { AgentSetup } from "./components/ui/AgentSetup";

/* ── Premium Documentation Components ── */
const Folder = (props: ComponentProps<typeof FumadocsFolder>) => (
  <div className="custom-folder-wrapper">
    <FumadocsFolder {...props} />
  </div>
);

const File = (props: ComponentProps<typeof FumadocsFile>) => (
  <div className="custom-file-wrapper">
    <FumadocsFile {...props} />
  </div>
);

const Section = ({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="mt-12 first:mt-0">
    <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-6 scroll-m-20 border-b pb-2 tracking-tight transition-colors first:mt-0">
      {title}
    </h2>
    <div className="space-y-4">{children}</div>
  </section>
);

const SubSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="mt-8">
    <h3 className="text-lg md:text-xl font-heading font-medium text-foreground mb-4 tracking-tight">
      {title}
    </h3>
    <div className="space-y-3">{children}</div>
  </div>
);

const InfoBox = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-6 py-5 px-7 rounded-2xl border border-accent/10 bg-accent/5 backdrop-blur-sm shadow-sm">
    {children}
  </div>
);

const Bold = ({ children }: { children: React.ReactNode }) => (
  <span className="text-foreground font-semibold">{children}</span>
);

const EmailLink = () => (
  <a
    href="mailto:legal@scalewithalap.com"
    className="text-accent hover:underline decoration-accent/30 underline-offset-4 transition-all"
  >
    legal@scalewithalap.com
  </a>
);

const MdxImage = (props: ComponentProps<"img">) => {
  const { src, alt, width, height, ...rest } = props;
  if (!src) return null;

  // If the image is a statically imported object, Next.js handles it directly.
  if (typeof src === "object" && src !== null) {
    return (
      <span className="block my-8 rounded-2xl border border-border/30 overflow-hidden shadow-md bg-muted/20">
        <Image
          src={src as unknown as StaticImageData}
          alt={alt || ""}
          className="w-full h-auto object-cover block m-0!"
          {...(rest as unknown as Record<string, unknown>)}
        />
      </span>
    );
  }

  // If the image is a string URL or path, parse the dimensions or use fallback values.
  let imgWidth: number | undefined;
  if (typeof width === "number") {
    imgWidth = width;
  } else if (typeof width === "string") {
    const parsed = parseInt(width, 10);
    if (!isNaN(parsed)) imgWidth = parsed;
  }

  let imgHeight: number | undefined;
  if (typeof height === "number") {
    imgHeight = height;
  } else if (typeof height === "string") {
    const parsed = parseInt(height, 10);
    if (!isNaN(parsed)) imgHeight = parsed;
  }

  return (
    <span className="block my-8 rounded-2xl border border-border/30 overflow-hidden shadow-md bg-muted/20">
      <Image
        src={src}
        alt={alt || ""}
        width={imgWidth ?? 800}
        height={imgHeight ?? 450}
        className="w-full h-auto object-cover block m-0!"
        {...(rest as unknown as Record<string, unknown>)}
      />
    </span>
  );
};

export const sharedMdxComponents = {
  ...defaultMdxComponents,
  Callout,
  Step,
  Steps,
  Card,
  Cards,
  Files,
  Folder,
  File,
  Accordion,
  Accordions,
  Tab,
  Tabs,
  Section,
  SubSection,
  InfoBox,
  Bold,
  EmailLink,
  Link,
  img: MdxImage,
  AgentSetup,
};

export function useMDXComponents(
  components?: Record<string, React.ComponentType>,
) {
  return {
    ...sharedMdxComponents,
    ...components,
  };
}
