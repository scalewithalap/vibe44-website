import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Image from "next/image";

export const docsLayoutOptions: BaseLayoutProps = {
  nav: {
    title: (
      <>
        <Image
          src="/logo-dark.png"
          alt="Vibe44 Logo"
          width={100}
          height={32}
          priority
          loading="eager"
          className="hidden dark:block object-contain"
          style={{ width: "auto", height: "auto" }}
        />
        <Image
          src="/logo-light.png"
          alt="Vibe44 Logo"
          width={100}
          height={32}
          priority
          loading="eager"
          className="dark:hidden object-contain"
          style={{ width: "auto", height: "auto" }}
        />
      </>
    ),
  },
  links: [{ text: "← Back to Home", url: "/", active: "none" }],
};
