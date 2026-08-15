"use client";

import React, { useState, useEffect } from "react";
import {
  Folder as FolderIcon,
  FolderOpen as FolderOpenIcon,
  File as FileIcon,
  ChevronRight,
  ChevronDown,
  Terminal,
  Info,
  Play,
} from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "next-themes";
import { PROJECT_TREE, TreeNode, FileNode } from "@/lib/projectTreeData";

// --- Short, Elegant Code Snippet (20 lines) to prevent right panel scrollbar ---
const CODE_SNIPPET = `// Dashboard Layout - The main wrapper for all authenticated pages.
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Read CSRF token (read-only — safe for Server Components)
  const csrfToken = await getCSRFToken(user.id);

  // Fetch profile to check onboarding status and admin role
  const [profile] = await db
    .select({
      onboardingCompleted: profiles.onboardingCompleted,
      role: profiles.role,
      fullName: profiles.fullName,
      avatarUrl: profiles.avatarUrl,
      subscriptionTier: profiles.subscriptionTier,
    })`;

// Helper function to locate a file node inside the tree recursively
const findFileByPath = (nodes: TreeNode[], path: string): FileNode | null => {
  for (const node of nodes) {
    if (node.type === "file" && node.path === path) {
      return node;
    }
    if (node.type === "folder") {
      const found = findFileByPath(node.children, path);
      if (found) return found;
    }
  }
  return null;
};

interface InteractiveTreeProps {
  onWatchVideo?: () => void;
}

export function InteractiveTree({ onWatchVideo }: InteractiveTreeProps) {
  const [selectedFile, setSelectedFile] = useState<TreeNode>(
    findFileByPath(PROJECT_TREE, "app/api/support/chat/route.ts") as FileNode,
  );
  const [hoveredItem, setHoveredItem] = useState<TreeNode | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<
    Record<string, boolean>
  >({});

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || resolvedTheme === "dark";
  const syntaxStyle = React.useMemo(() => {
    const base = isDark ? vscDarkPlus : vs;
    const cloned = { ...base };

    const preKey = 'pre[class*="language-"]';
    if (cloned[preKey]) {
      cloned[preKey] = { ...cloned[preKey] };
      delete cloned[preKey].background;
      delete cloned[preKey].backgroundColor;
      delete cloned[preKey].border;
    }

    const codeKey = 'code[class*="language-"]';
    if (cloned[codeKey]) {
      cloned[codeKey] = { ...cloned[codeKey] };
      delete cloned[codeKey].background;
      delete cloned[codeKey].backgroundColor;
      delete cloned[codeKey].border;
    }

    return cloned;
  }, [isDark]);

  // Toggle Folder expansion
  const toggleFolder = (path: string) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  // Render tree recursively
  const renderTree = (nodes: TreeNode[], depth = 0) => {
    return nodes.map((node) => {
      const isFolder = node.type === "folder";
      const isExpanded = expandedFolders[node.path];
      const isSelected = !isFolder && selectedFile.path === node.path;
      const paddingLeft = `calc(var(--depth-indent) * ${depth})`;

      // Premium visual selection or hover states with theme support
      const itemColorClass = isSelected
        ? "bg-slate-200/60 dark:bg-zinc-800/80 shadow-sm"
        : "hover:bg-slate-100/60 dark:hover:bg-zinc-800/40";

      // Icon overrides
      const IconComponent =
        node.icon ||
        (isFolder ? (isExpanded ? FolderOpenIcon : FolderIcon) : FileIcon);
      const iconColorClass =
        node.iconColor ||
        (isFolder
          ? "text-amber-500 dark:text-amber-400"
          : "text-slate-700 dark:text-slate-400");

      return (
        <div key={node.path} className="w-full flex flex-col">
          {/* Node Trigger */}
          <div
            onClick={() => {
              if (isFolder) {
                toggleFolder(node.path);
              } else {
                setSelectedFile(node);
              }
            }}
            onMouseEnter={() => setHoveredItem(node)}
            onMouseLeave={() => setHoveredItem(null)}
            className={`
              group/item relative flex items-center gap-1.5 py-1 px-2.5 mx-1 rounded-md cursor-pointer text-[11px] sm:text-xs font-heading font-medium tracking-wide transition-all duration-200 select-none
              [--depth-indent:5px]
              ${itemColorClass}
            `}
            style={{ paddingLeft }}
          >
            {/* Folder Chevron */}
            {isFolder ? (
              <span className="text-slate-400 cursor-pointer dark:text-zinc-500/70 group-hover/item:text-slate-600 dark:group-hover/item:text-zinc-400 transition-colors shrink-0">
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 animate-in fade-in zoom-in duration-200" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 animate-in fade-in zoom-in duration-200" />
                )}
              </span>
            ) : (
              <span className="w-3.5 h-3.5 shrink-0" />
            )}

            {/* Icon */}
            <IconComponent
              className={`w-3.5 h-3.5 transition-transform group-hover/item:scale-105 shrink-0 ${iconColorClass}`}
            />

            {/* Name & Description - Guaranteed White on Dark, Black on Light */}
            <span className="truncate font-medium flex-1 flex items-center min-w-0">
              <span className="text-foreground cursor-pointer shrink-0 transition-colors">
                {node.name}
              </span>
              {node.description && (
                <span className="ml-1.5 text-muted cursor-pointer font-normal truncate opacity-90 text-[10px] sm:text-xs transition-colors inline-block">
                  - {node.description}
                </span>
              )}
            </span>

            {/* Elegant Speech Bubble Tooltip */}
            {node.description &&
              (() => {
                const isNearTop =
                  node.path === ".agents" ||
                  node.path.startsWith(".agents/") ||
                  node.path === ".github" ||
                  node.path.startsWith(".github/") ||
                  node.path === "app" ||
                  node.path.startsWith("app/");

                return isNearTop ? (
                  <div className="absolute text-left left-4 top-full mt-2.5 z-50 hidden group-hover/item:block w-max max-w-70 px-4 py-1.5 rounded-lg bg-[#0c0c0e] dark:bg-[#ffffff] border border-zinc-800/80 dark:border-slate-200/80 text-zinc-200 dark:text-slate-800 text-[12px] sm:text-xs shadow-xl animate-in fade-in slide-in-from-top-1 duration-200 pointer-events-none select-none font-medium tracking-normal">
                    <span>{node.description}</span>
                    {/* Speech Bubble Arrow pointing UP */}
                    <div className="absolute -top-1.25 left-6 w-2 h-2 rotate-45 bg-[#0c0c0e] dark:bg-[#ffffff] border-l border-t border-zinc-800/80 dark:border-slate-200/80" />
                  </div>
                ) : (
                  <div className="absolute text-left left-4 bottom-full mb-2.5 z-50 hidden group-hover/item:block w-max max-w-70 px-4 py-1.5 rounded-lg bg-[#0c0c0e] dark:bg-[#ffffff] border border-zinc-800/80 dark:border-slate-200/80 text-zinc-200 dark:text-slate-800 text-[12px] sm:text-xs shadow-xl animate-in fade-in slide-in-from-bottom-1 duration-200 pointer-events-none select-none font-medium tracking-normal">
                    <span>{node.description}</span>
                    {/* Speech Bubble Arrow pointing DOWN */}
                    <div className="absolute -bottom-1.25 left-6 w-2 h-2 rotate-45 bg-[#0c0c0e] dark:bg-[#ffffff] border-r border-b border-zinc-800/80 dark:border-slate-200/80" />
                  </div>
                );
              })()}
          </div>

          {/* Children container with subtle vertical connector lines */}
          {isFolder && isExpanded && (
            <div
              className="pl-1 flex flex-col border-l border-slate-200/80 dark:border-zinc-800/60 transition-all duration-300 sm:[--depth-indent:8.5px]"
              style={{ marginLeft: "calc(var(--depth-indent) + 3px)" }}
            >
              {renderTree(node.children, depth + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  // Get active display context (hovered item description or fallback to selected file)
  const activeContext = hoveredItem ?? selectedFile;

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full bg-background flex flex-col items-stretch justify-start border border-muted/50 dark:border-muted/30 shadow-2xl rounded-2xl overflow-hidden backdrop-blur-xl transition-all duration-300">
        {/* Top Windows Style Bar */}
        <div className="h-10 md:h-12 flex items-center justify-between border-b bg-background border-muted/50 dark:border-muted/30 px-4 w-full select-none">
          {/* Left Slot: Mac mock dots */}
          <div className="w-12 md:w-24 shrink-0 flex items-center gap-1 sm:gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] hover:brightness-75 transition-all shadow-[inset_0_1px_1px_rgba(0,0,0,0.1)]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] hover:brightness-75 transition-all shadow-[inset_0_1px_1px_rgba(0,0,0,0.1)]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f] hover:brightness-75 transition-all shadow-[inset_0_1px_1px_rgba(0,0,0,0.1)]" />
          </div>

          {/* Center Slot: Editor Title */}
          <div className="flex-1 flex items-center justify-center gap-1 text-[10px] sm:text-xs md:text-sm font-heading font-semibold text-slate-800 dark:text-zinc-200 uppercase min-w-0">
            <Terminal className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-accent shrink-0" />
            <span>Vibe44 Project Structure</span>
          </div>

          {/* Right Slot: Perfectly balanced to match Left Slot width for centering */}
          <div className="w-12 md:w-24 shrink-0 flex items-center justify-end"></div>
        </div>

        {/* Main Dual-pane Window */}
        <div className="flex flex-col md:flex-row items-stretch min-h-0 md:min-h-115 md:h-130">
          {/* Left Explorer Pane - Taller on mobile/tablet, auto on desktop */}
          <div className="w-full md:w-100 shrink-0 flex-none md:flex-initial md:border-r border-muted/50 dark:border-muted/30 bg-slate-50 dark:bg-background p-2 sm:p-4 h-137.5 sm:h-212.5 md:h-auto overflow-y-scroll custom-scrollbar">
            <div className="flex flex-col w-full gap-0.5">
              {renderTree(PROJECT_TREE)}
            </div>
          </div>

          {/* Right Code Editor Pane - STRICTLY NON-SCROLLABLE */}
          <div className="hidden md:flex flex-1 flex-col overflow-hidden bg-background">
            {/* Syntax Highlighter Viewport */}
            <div className="flex-1 bg-background flex flex-col overflow-hidden p-4 sm:p-6 font-mono text-[11px] sm:text-xs md:text-sm leading-relaxed relative transition-colors duration-200">
              <div className="flex-1 flex items-stretch gap-4 overflow-hidden">
                {/* Simulated Line Numbers */}
                <div
                  className={`text-right select-none pr-1.5 border-r shrink-0 font-medium flex flex-col gap-0.5 transition-colors duration-200 overflow-hidden border-muted/25 dark:border-muted/15 ${isDark ? "text-zinc-400" : "text-slate-600"}`}
                >
                  {CODE_SNIPPET.split("\n").map((_, i) => (
                    <div
                      key={i}
                      className="h-5 flex items-center justify-end min-w-5"
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>

                {/* Highlighter Component - Strictly no scrollbars and occupies full height */}
                <div className="flex-1 min-w-0 flex flex-col gap-0.5 overflow-hidden">
                  <SyntaxHighlighter
                    language="typescript"
                    style={syntaxStyle}
                    wrapLines={true}
                    lineProps={{
                      style: { whiteSpace: "pre-wrap", wordBreak: "break-all" },
                    }}
                    customStyle={{
                      backgroundColor: "transparent",
                      border: "none",
                      padding: 0,
                      margin: 0,
                      fontFamily: "inherit",
                      fontSize: "inherit",
                      lineHeight: "1.25rem",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-all",
                      overflow: "hidden", // Strict scrollbar suppression
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: "inherit",
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-all",
                      },
                    }}
                  >
                    {CODE_SNIPPET}
                  </SyntaxHighlighter>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contextual Info Status Bar */}
        <div className="h-10 sm:h-12 border-t bg-background border-muted/50 dark:border-muted/30 px-4 w-full flex items-center justify-between gap-3 text-xs font-heading font-medium text-foreground/90 select-none relative z-10">
          <div className="flex items-center gap-2 truncate flex-1">
            <Info className="hidden sm:inline w-4 h-4 text-accent animate-pulse shrink-0" />
            <span className="text-muted shrink-0 hidden sm:inline-block font-semibold text-[10px] sm:text-sm">
              {activeContext.type === "folder" ? "Directory" : "File"}:
            </span>
            <span className="font-mono text-[10px] sm:text-sm bg-foreground/10 px-1.5 py-0.5 rounded-md text-foreground font-semibold shrink-0 max-w-30 sm:max-w-none truncate">
              {activeContext.path}
            </span>
            <span className="text-muted text-[10px] sm:text-sm truncate font-medium border-l border-border/80 pl-2">
              {activeContext.description}
            </span>
          </div>

          {/* Pulsing Glowing Demo Video Action Button */}
          <button
            onClick={onWatchVideo}
            className="hidden md:inline-flex group relative cursor-pointer items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl leading-none text-xs sm:text-sm font-heading font-bold uppercase tracking-wider border border-accent/30 bg-background hover:bg-slate-100 dark:hover:bg-zinc-900 hover:border-accent/60 text-accent transition-all duration-300 shadow-[0_0_12px_rgba(249,115,22,0.15)] dark:shadow-[0_0_12px_rgba(249,115,22,0.1)] hover:scale-105 active:scale-95 focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <span className="relative flex items-center gap-1.5 leading-none cursor-pointer">
              <Play className="w-3 h-3 fill-accent/10" />
              <span className="cursor-pointer">Watch Demo Video</span>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile-only text-only watch demo button below the card */}
      {onWatchVideo && (
        <button
          onClick={onWatchVideo}
          className="flex items-center justify-center md:hidden mt-4 text-md font-heading font-semibold text-accent hover:underline gap-1 cursor-pointer transition-colors active:scale-95 duration-200 rounded-xl leading-none px-4 py-2"
        >
          <Play className="w-4 h-4" />
          Watch Demo Video
        </button>
      )}
    </div>
  );
}
