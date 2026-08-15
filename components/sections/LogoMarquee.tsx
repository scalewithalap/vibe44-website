"use client";

import React, { memo } from "react";
import { LogoWithTooltip } from "../ui/LogoWithTooltip";
import {
  Antigravity,
  ClaudeCode,
  Cursor,
  Codex,
  Windsurf,
  GithubCopilot,
  ElevenLabs,
  KiloCode,
  Cline,
  GeminiCLI,
  OpenCode,
  Trae,
  Vercel,
  OpenAI,
  Claude,
  Gemini,
  DeepSeek,
  OpenRouter,
} from "@lobehub/icons";

export const iconClass =
  "h-5 w-auto shrink-0 sm:h-6 md:h-9 object-contain pointer-events-none";

export interface TechStackItem {
  name: string;
  tooltipText: string;
  icon: React.ReactNode;
}

const MARQUEE_COPIES = [0, 1] as const;

export const TECH_STACK_ITEMS: TechStackItem[] = [
  {
    name: "Claude Code",
    tooltipText: "Optimized for Claude Code",
    icon: <ClaudeCode.Color size={32} className={iconClass} />,
  },
  {
    name: "Codex",
    tooltipText: "Optimized for Codex",
    icon: <Codex.Color size={32} className={iconClass} />,
  },
  {
    name: "Cursor",
    tooltipText: "Optimized for Cursor",
    icon: <Cursor size={32} className={iconClass} />,
  },
  {
    name: "Google Antigravity",
    tooltipText: "Optimized for Google Antigravity",
    icon: <Antigravity.Color size={32} className={iconClass} />,
  },
  {
    name: "Kilo Code",
    tooltipText: "Optimized for Kilo Code",
    icon: <KiloCode size={32} className={iconClass} />,
  },
  {
    name: "Cline",
    tooltipText: "Optimized for Cline",
    icon: <Cline size={32} className={iconClass} />,
  },
  {
    name: "Gemini CLI",
    tooltipText: "Optimized for Gemini CLI",
    icon: <GeminiCLI.Color size={32} className={iconClass} />,
  },
  {
    name: "OpenCode",
    tooltipText: "Optimized for OpenCode",
    icon: <OpenCode size={32} className={iconClass} />,
  },
  {
    name: "TRAE",
    tooltipText: "Optimized for TRAE",
    icon: <Trae.Color size={32} className={iconClass} />,
  },
  {
    name: "Windsurf",
    tooltipText: "Optimized for Windsurf",
    icon: <Windsurf size={32} className={iconClass} />,
  },
  {
    name: "GitHub Copilot",
    tooltipText: "Optimized for GitHub Copilot",
    icon: <GithubCopilot size={32} className={iconClass} />,
  },
  {
    name: "Lemon Squeezy",
    tooltipText: "Payments by Lemon Squeezy",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 21 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.92882 17.1856L14.4401 20.6583C15.3711 21.0889 16.0282 21.8116 16.3831 22.6406C17.2807 24.7399 16.0539 26.8869 14.1281 27.6591C12.2019 28.4309 10.1491 27.9342 9.21568 25.7511L5.94677 18.0866C5.69346 17.4925 6.3298 16.9087 6.92882 17.1856Z"
          fill="#FFC233"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M7.37906 14.9376L15.1327 12.0066C17.7096 11.0325 20.5245 12.8756 20.4865 15.5536C20.4859 15.5886 20.4853 15.6235 20.4844 15.6588C20.4287 18.2666 17.6921 20.0194 15.1718 19.0968L7.3864 16.2473C6.76536 16.0201 6.76077 15.1713 7.37906 14.9376Z"
          fill="#FFC233"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.94499 13.9224L14.5671 10.6837C17.0999 9.60736 17.7427 6.37695 15.759 4.51043C15.733 4.48585 15.707 4.46156 15.6807 4.43728C13.7358 2.63207 10.5208 3.26767 9.41358 5.64539L5.99323 12.9915C5.72033 13.5773 6.3371 14.1806 6.94499 13.9224Z"
          fill="#FFC233"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M4.98349 12.6426L7.75465 5.04415C8.09822 4.102 8.03458 3.1412 7.67939 2.3122C6.77994 0.21378 4.34409 -0.463579 2.41853 0.309741C0.493284 1.08336 -0.594621 2.84029 0.340622 5.02253L3.63095 12.6787C3.8861 13.272 4.76261 13.2486 4.98349 12.6426Z"
          fill="#FFC233"
        />
      </svg>
    ),
  },
  {
    name: "Stripe",
    tooltipText: "Payments by Stripe",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_1020_21)">
          <path
            d="M37.2262 0H10.7738C4.8236 0 0 4.8236 0 10.7738V37.2262C0 43.1764 4.8236 48 10.7738 48H37.2262C43.1764 48 48 43.1764 48 37.2262V10.7738C48 4.8236 43.1764 0 37.2262 0Z"
            fill="#6772E5"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M22.113 18.6222C22.113 17.475 23.0607 16.9596 24.5903 16.9596C27.1251 17.0144 29.6124 17.6576 31.856 18.8384V12.0383C29.5476 11.133 27.0863 10.6814 24.607 10.7082C18.688 10.7082 14.731 13.8006 14.731 19.0213C14.731 27.1016 25.8373 25.7882 25.8373 29.2797C25.8373 30.6264 24.6568 31.0587 23.0441 31.0587C20.203 30.902 17.437 30.0882 14.9637 28.6811V35.6475C17.4839 36.7365 20.199 37.3022 22.9443 37.3102C29.0129 37.3102 33.2027 34.3174 33.2027 28.997C33.2526 20.3348 22.113 21.8976 22.113 18.6222Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_1020_21">
            <rect width="48" height="48" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Polar",
    tooltipText: "Monetization by Polar",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_1_4)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M66.4284 274.26C134.876 320.593 227.925 302.666 274.258 234.219C320.593 165.771 302.666 72.7222 234.218 26.3885C165.77 -19.9451 72.721 -2.0181 26.3873 66.4297C-19.9465 134.877 -2.01938 227.927 66.4284 274.26ZM47.9555 116.67C30.8375 169.263 36.5445 221.893 59.2454 256.373C18.0412 217.361 7.27564 150.307 36.9437 92.318C55.9152 55.2362 87.5665 29.3937 122.5 18.3483C90.5911 36.7105 62.5549 71.8144 47.9555 116.67ZM175.347 283.137C211.377 272.606 244.211 246.385 263.685 208.322C293.101 150.825 282.768 84.4172 242.427 45.2673C264.22 79.7626 269.473 131.542 252.631 183.287C237.615 229.421 208.385 265.239 175.347 283.137ZM183.627 266.229C207.945 245.418 228.016 210.604 236.936 168.79C251.033 102.693 232.551 41.1978 195.112 20.6768C214.97 47.3945 225.022 99.2902 218.824 157.333C214.085 201.724 200.814 240.593 183.627 266.229ZM63.7178 131.844C49.5155 198.43 68.377 260.345 106.374 280.405C85.9962 254.009 75.5969 201.514 81.8758 142.711C86.5375 99.0536 99.4504 60.737 116.225 35.0969C92.2678 55.983 72.5384 90.4892 63.7178 131.844ZM199.834 149.561C200.908 217.473 179.59 272.878 152.222 273.309C124.853 273.742 101.797 219.039 100.724 151.127C99.6511 83.2138 120.968 27.8094 148.337 27.377C175.705 26.9446 198.762 81.648 199.834 149.561Z"
            fill="#0062FF"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_4">
            <rect width="300" height="300" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Creem",
    tooltipText: "Payments by Creem",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 54 47"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M7.44678 1H1L26.9696 46L53 1H9.39298L26.9696 31.4858L30.193 26.0202L19.0632 6.7085H43.3298L26.9696 34.8866L7.44678 1Z"
          stroke="#ffbd98"
          fill="#ffbd98"
          fillOpacity="1"
          strokeOpacity="0"
          strokeWidth="0"
        />
      </svg>
    ),
  },
  {
    name: "Dodo Payments",
    tooltipText: "Payments by Dodo Payments",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 71 71"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M35.5 0C15.8946 0 0 15.8946 0 35.5C0 55.1054 15.8946 71 35.5 71C55.1054 71 71 55.1054 71 35.5C71 15.8946 55.1054 0 35.5 0Z"
          fill="#CAF840"
        />
        <mask
          id="mask0_1988_2"
          maskUnits="userSpaceOnUse"
          x="12"
          y="16"
          width="50"
          height="42"
        >
          <path
            d="M61.3652 16.4844H12.6719V57.0493H61.3652V16.4844Z"
            fill="white"
          />
        </mask>
        <g mask="url(#mask0_1988_2)">
          <path
            d="M31.52 25.8456H31.4984C30.1564 25.4605 28.7365 26.2308 28.2819 27.5031C27.7798 28.8707 28.5763 30.4372 29.9832 30.87C33.429 31.8481 34.9096 26.9103 31.52 25.8456Z"
            fill="#121212"
          />
          <path
            d="M60.8844 32.8233C56.4479 23.1093 42.2943 27.1291 40.9873 24.5848C37.1567 18.5747 30.0063 15.1997 22.276 16.9391C21.0856 16.4632 16.9867 16.3334 14.3378 17.9992L15.935 18.7046C16.0562 18.7565 16.0215 18.7435 16.199 18.8084C16.9218 19.081 16.7963 19.0031 16.2769 19.2887C15.0867 19.9853 13.602 20.7944 12.6758 22.0103C12.7147 22.0665 14.7144 22.5469 14.7144 22.5469C14.749 22.5555 15.1213 22.5945 15.039 22.7589C8.49895 33.083 19.5275 48.6642 24.8816 57.0498H40.3812C37.9877 52.7662 35.2522 46.9204 36.1871 42.9526C36.3559 42.2344 36.5724 41.3214 37.4553 41.2003C39.5892 40.8585 42.4459 40.8887 44.4801 40.6593C44.4801 40.6593 44.4902 40.6593 44.5104 40.6593C44.9433 40.6377 55.5389 39.292 58.0754 45.895C58.2917 46.5007 58.7895 46.107 58.9886 45.7089C60.8801 41.9487 62.1007 36.0296 60.8931 32.8276L60.8844 32.8233ZM43.779 29.6344C43.0345 30.9627 42.5281 32.6891 42.3983 34.195C42.3289 35.1512 42.4286 36.0945 42.5237 37.0507C42.5757 37.5786 42.58 38.245 42.1559 38.5911C41.788 38.9026 41.1776 38.9329 40.563 38.9762C37.5462 38.9632 30.188 38.9762 27.353 37.0464L27.3357 37.0334C23.2108 34.5195 21.0034 28.8425 23.4532 24.4334C24.2453 22.9363 25.7039 21.9627 27.366 21.5949C29.5042 21.1059 31.8588 21.4695 33.7676 22.4689C34.5467 22.8627 35.4773 23.3819 36.1871 23.9791C37.5938 25.2079 38.7971 26.4844 40.6409 26.8781C41.4892 27.1204 42.3723 27.0858 43.2206 27.2589C44.8092 27.6396 44.4109 28.544 43.7747 29.6257L43.779 29.6344Z"
            fill="#121212"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    tooltipText: "Built with TypeScript",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 512 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect fill="#3178c6" height="512" rx="50" width="512" />
        <path
          clipRule="evenodd"
          d="m316.939 407.424v50.061c8.138 4.172 17.763 7.3 28.875 9.386s22.823 3.129 35.135 3.129c11.999 0 23.397-1.147 34.196-3.442 10.799-2.294 20.268-6.075 28.406-11.342 8.138-5.266 14.581-12.15 19.328-20.65s7.121-19.007 7.121-31.522c0-9.074-1.356-17.026-4.069-23.857s-6.625-12.906-11.738-18.225c-5.112-5.319-11.242-10.091-18.389-14.315s-15.207-8.213-24.18-11.967c-6.573-2.712-12.468-5.345-17.685-7.9-5.217-2.556-9.651-5.163-13.303-7.822-3.652-2.66-6.469-5.476-8.451-8.448-1.982-2.973-2.974-6.336-2.974-10.091 0-3.441.887-6.544 2.661-9.308s4.278-5.136 7.512-7.118c3.235-1.981 7.199-3.52 11.894-4.615 4.696-1.095 9.912-1.642 15.651-1.642 4.173 0 8.581.313 13.224.938 4.643.626 9.312 1.591 14.008 2.894 4.695 1.304 9.259 2.947 13.694 4.928 4.434 1.982 8.529 4.276 12.285 6.884v-46.776c-7.616-2.92-15.937-5.084-24.962-6.492s-19.381-2.112-31.066-2.112c-11.895 0-23.163 1.278-33.805 3.833s-20.006 6.544-28.093 11.967c-8.086 5.424-14.476 12.333-19.171 20.729-4.695 8.395-7.043 18.433-7.043 30.114 0 14.914 4.304 27.638 12.912 38.172 8.607 10.533 21.675 19.45 39.204 26.751 6.886 2.816 13.303 5.579 19.25 8.291s11.086 5.528 15.415 8.448c4.33 2.92 7.747 6.101 10.252 9.543 2.504 3.441 3.756 7.352 3.756 11.733 0 3.233-.783 6.231-2.348 8.995s-3.939 5.162-7.121 7.196-7.147 3.624-11.894 4.771c-4.748 1.148-10.303 1.721-16.668 1.721-10.851 0-21.597-1.903-32.24-5.71-10.642-3.806-20.502-9.516-29.579-17.13zm-84.159-123.342h64.22v-41.082h-179v41.082h63.906v182.918h50.874z"
          fill="#fff"
          fillRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    tooltipText: "Styled with Tailwind CSS",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M23.9988 10C17.5991 10 13.5994 13.1999 11.9997 19.6001C14.3997 16.3997 17.1998 15.1997 20.3997 16C22.2254 16.456 23.5302 17.7812 24.9747 19.2471C27.3276 21.6353 30.0511 24.3997 35.9994 24.3997C42.3991 24.3997 46.3989 21.1998 47.999 14.7996C45.599 17.9999 42.7988 19.1999 39.599 18.3996C37.7733 17.9437 36.4685 16.6184 35.024 15.1526C32.6707 12.7643 29.9476 10 23.9988 10ZM11.9997 24.3997C5.5999 24.3997 1.60017 27.5995 0 33.9997C2.40002 30.7994 5.19975 29.5994 8.39962 30.3997C10.2257 30.8566 11.5301 32.1809 12.9746 33.6468C15.3275 36.035 18.0514 38.7993 23.9993 38.7993C30.3995 38.7993 34.3992 35.5994 35.9994 29.1992C33.5994 32.3996 30.7992 33.5996 27.5993 32.7993C25.7737 32.3433 24.4689 31.0181 23.0243 29.5527C20.6715 27.164 17.948 24.3997 11.9997 24.3997Z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: "Supabase",
    tooltipText: "Database by Supabase",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 24 24"
        fill="#3ECF8E"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "auto", height: "auto" }}
      >
        <path d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z" />
      </svg>
    ),
  },
  {
    name: "Trigger.dev",
    tooltipText: "Background Jobs by Trigger.dev",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 109 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M32.569 38.1914L54.5301 0.158447L108.956 94.4175H0.104248L22.0654 56.3834L37.6003 65.3517L31.1753 76.4795H77.885L54.5301 36.0332L48.1051 47.1609L32.569 38.1914Z"
          fill="url(#paint0_linear_173_9378)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_173_9378"
            x1="88.2367"
            y1="94.4175"
            x2="87.2207"
            y2="27.8737"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#41FF54" />
            <stop offset="1" stopColor="#E7FF52" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "QStash",
    tooltipText: "Message Queues by Upstash QStash",
    icon: (
      <svg
        className={iconClass}
        viewBox="0 0 354 472"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_39_147)">
          <path
            d="M0.421875 412.975C78.5269 491.079 205.16 491.079 283.265 412.975C361.369 334.87 361.369 208.237 283.265 130.132L247.909 165.487C306.488 224.066 306.488 319.041 247.909 377.619C189.331 436.198 94.3559 436.198 35.7769 377.619L0.421875 412.975Z"
            fill="#34D399"
          />
          <path
            d="M71.1328 342.264C110.185 381.316 173.501 381.316 212.554 342.264C251.606 303.212 251.606 239.895 212.554 200.843L177.199 236.198C196.725 255.724 196.725 287.382 177.199 306.909C157.672 326.435 126.014 326.435 106.488 306.909L71.1328 342.264Z"
            fill="#34D399"
          />
          <path
            d="M353.974 59.421C275.869 -18.6835 149.236 -18.6835 71.1315 59.421C-6.97352 137.526 -6.97352 264.159 71.1315 342.264L106.486 306.909C47.9085 248.33 47.9085 153.355 106.486 94.777C165.065 36.198 260.04 36.198 318.618 94.777L353.974 59.421Z"
            fill="#6EE7B7"
          />
          <path
            d="M283.264 130.132C244.212 91.08 180.894 91.08 141.842 130.132C102.789 169.185 102.789 232.501 141.842 271.553L177.197 236.198C157.671 216.672 157.671 185.014 177.197 165.487C196.723 145.961 228.381 145.961 247.908 165.487L283.264 130.132Z"
            fill="#6EE7B7"
          />
        </g>
        <defs>
          <clipPath id="clip0_39_147">
            <rect width="354" height="472" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Sentry",
    tooltipText: "Error Tracking by Sentry",
    icon: (
      <svg
        className={`${iconClass} dark:brightness-0 dark:invert`}
        viewBox="0 0 24 24"
        fill="#362D59"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "auto", height: "auto" }}
      >
        <path d="M13.91 2.505c-.873-1.448-2.972-1.448-3.844 0L6.904 7.92a15.478 15.478 0 0 1 8.53 12.811h-2.221A13.301 13.301 0 0 0 5.784 9.814l-2.926 5.06a7.65 7.65 0 0 1 4.435 5.848H2.194a.365.365 0 0 1-.298-.534l1.413-2.402a5.16 5.16 0 0 0-1.614-.913L.296 19.275a2.182 2.182 0 0 0 .812 2.999 2.24 2.24 0 0 0 1.086.288h6.983a9.322 9.322 0 0 0-3.845-8.318l1.11-1.922a11.47 11.47 0 0 1 4.95 10.24h5.915a17.242 17.242 0 0 0-7.885-15.28l2.244-3.845a.37.37 0 0 1 .504-.13c.255.14 9.75 16.708 9.928 16.9a.365.365 0 0 1-.327.543h-2.287c.029.612.029 1.223 0 1.831h2.297a2.206 2.206 0 0 0 1.922-3.31z" />
      </svg>
    ),
  },
  {
    name: "PostHog",
    tooltipText: "Product Analytics by PostHog",
    icon: (
      <svg
        className={`${iconClass} dark:brightness-0 dark:invert`}
        viewBox="0 0 24 24"
        fill="#F54E00"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "auto", height: "auto" }}
      >
        <path d="M9.854 14.5 5 9.647.854 5.5A.5.5 0 0 0 0 5.854V8.44a.5.5 0 0 0 .146.353L5 13.647l.147.146L9.854 18.5l.146.147v-.049c.065.03.134.049.207.049h2.586a.5.5 0 0 0 .353-.854L9.854 14.5zm0-5-4-4a.487.487 0 0 0-.409-.144.515.515 0 0 0-.356.21.493.493 0 0 0-.089.288V8.44a.5.5 0 0 0 .147.353l9 9a.5.5 0 0 0 .853-.354v-2.585a.5.5 0 0 0-.146-.354l-5-5zm1-4a.5.5 0 0 0-.854.354V8.44a.5.5 0 0 0 .147.353l4 4a.5.5 0 0 0 .853-.354V9.854a.5.5 0 0 0-.146-.354l-4-4zm12.647 11.515a3.863 3.863 0 0 1-2.232-1.1l-4.708-4.707a.5.5 0 0 0-.854.354v6.585a.5.5 0 0 0 .5.5H23.5a.5.5 0 0 0 .5-.5v-.6c0-.276-.225-.497-.499-.532zm-5.394.032a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6zM.854 15.5a.5.5 0 0 0-.854.354v2.293a.5.5 0 0 0 .5.5h2.293c.222 0 .39-.135.462-.309a.493.493 0 0 0-.109-.545L.854 15.501zM5 14.647.854 10.5a.5.5 0 0 0-.854.353v2.586a.5.5 0 0 0 .146.353L4.854 18.5l.146.147h2.793a.5.5 0 0 0 .353-.854L5 14.647z" />
      </svg>
    ),
  },
  {
    name: "Resend",
    tooltipText: "Email Delivery by Resend",
    icon: (
      <svg
        className={`${iconClass} dark:brightness-0 dark:invert`}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "auto", height: "auto" }}
      >
        <path d="M14.679 0c4.648 0 7.413 2.765 7.413 6.434s-2.765 6.434-7.413 6.434H12.33L24 24h-8.245l-8.88-8.44c-.636-.588-.93-1.273-.93-1.86 0-.831.587-1.565 1.713-1.883l4.574-1.224c1.737-.465 2.936-1.81 2.936-3.572 0-2.153-1.761-3.4-3.939-3.4H0V0z" />
      </svg>
    ),
  },
  {
    name: "Vercel Analytics",
    tooltipText: "Web Analytics by Vercel",
    icon: <Vercel size={32} className={iconClass} />,
  },
  {
    name: "OpenAI",
    tooltipText: "AI Models by OpenAI",
    icon: <OpenAI size={32} className={iconClass} />,
  },
  {
    name: "Claude",
    tooltipText: "AI Models by Anthropic Claude",
    icon: <Claude.Color size={32} className={iconClass} />,
  },
  {
    name: "Gemini",
    tooltipText: "AI Models by Google Gemini",
    icon: <Gemini.Color size={32} className={iconClass} />,
  },
  {
    name: "DeepSeek",
    tooltipText: "AI Models by DeepSeek",
    icon: <DeepSeek.Color size={32} className={iconClass} />,
  },
  {
    name: "OpenRouter",
    tooltipText: "AI Models by OpenRouter (Soon)",
    icon: <OpenRouter size={32} className={iconClass} />,
  },
  {
    name: "ElevenLabs",
    tooltipText: "Voice AI by ElevenLabs",
    icon: <ElevenLabs size={32} className={iconClass} />,
  },
  {
    name: "GitHub",
    tooltipText: "Version Control by GitHub",
    icon: (
      <svg
        className={`${iconClass} dark:brightness-0 dark:invert`}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "auto", height: "auto" }}
      >
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
];

export const LogoMarquee = memo(function LogoMarquee() {
  return (
    <section className="z-1 logo-marquee-shell relative pb-6 md:pb-10 max-w-full mx-auto overflow-hidden group">
      <div
        className="w-full relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="logo-marquee-track flex w-max items-center relative z-20">
          {MARQUEE_COPIES.map((copyIndex) => (
            <div
              key={copyIndex}
              className="flex items-center gap-4 md:gap-10 pr-4 sm:pr-8 md:pr-12"
            >
              {TECH_STACK_ITEMS.map((logo) => (
                <LogoWithTooltip
                  key={`${copyIndex}-${logo.name}`}
                  text={logo.tooltipText}
                >
                  <div className="flex items-center gap-1.5 md:gap-3 cursor-pointer">
                    <div className="relative w-4 h-4 md:w-6 md:h-6 flex items-center justify-center">
                      {logo.icon}
                    </div>
                    <span className="text-sm sm:text-lg md:text-xl font-heading font-bold text-muted group-hover/logo:text-accent transition-colors duration-300 whitespace-nowrap">
                      {logo.name}
                    </span>
                  </div>
                </LogoWithTooltip>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
