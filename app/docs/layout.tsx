import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import { docsSource } from "@/lib/docs/source";
import { docsLayoutOptions } from "@/app/layout.config";

export default function DocsRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootProvider search={{ options: { api: "/api/docs" } }}>
      <div className="relative min-h-screen">
        {/* Atmospheric background gradients */}
        <div className="fixed inset-0 z-[-1] pointer-events-none contain-strict">
          <div
            className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[80px]"
            style={{ transform: "translateZ(0)" }}
          />
          <div
            className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-900/5 blur-[80px]"
            style={{ transform: "translateZ(0)" }}
          />
          <div
            className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-cyan-900/5 blur-[80px]"
            style={{ transform: "translateZ(0)" }}
          />
        </div>

        <DocsLayout
          tree={docsSource.pageTree}
          {...docsLayoutOptions}
          sidebar={{ defaultOpenLevel: 1, collapsible: true }}
        >
          {children}
        </DocsLayout>
      </div>
    </RootProvider>
  );
}
