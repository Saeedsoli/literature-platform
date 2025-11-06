# Project Handoff Brief: Literature Platform

Welcome to the team! This document is a quick-start guide for any new developer or AI agent joining the project.

---

## 1. What is this?

This is the repository for the **Literature Platform**, a modern digital ecosystem for creative content. It is a monorepo containing the frontend website and the backend CMS configuration.

-   **The Goal:** To build a high-quality, performant, and scalable platform to host content like book supplements, articles, podcasts, and more.
-   **The Stack:** Next.js, TypeScript, Tailwind CSS, Sanity.io, Vercel.

---

## 2. Your Role

Your primary focus will be on the technical implementation within the `/platform` directory. You will be responsible for developing, testing, and maintaining the Next.js application and the Sanity Studio configuration.

You are not expected to manage the book production process, which is handled in a separate repository.

---

## 3. Where to Start

1.  **Read the `README.md`:** It contains the essential quick-start instructions.
2.  **Follow the `INSTALLATION-GUIDE.md`:** This will guide you through setting up the project locally.
3.  **Explore the Codebase:**
    -   `platform/apps/web`: This is the Next.js application. Start by looking at `app/` for the page structure.
    -   `platform/packages/sanity-studio`: This is the Sanity CMS. Look at `schemas/` to understand the content models.

---

## 4. Key Concepts

-   **Monorepo:** We use `pnpm` workspaces. All commands should generally be run from the root of the `literature-platform` directory.
-   **Headless Architecture:** The frontend (`web`) and content (`sanity-studio`) are completely decoupled. They only communicate via API.
-   **Static First:** Most pages are statically generated (SSG) for performance.

---

## 5. Important Commands

-   `pnpm install`: Install all dependencies.
-   `pnpm dev`: Run the Next.js frontend.
-   `pnpm dev:studio`: Run the Sanity Studio.
-   `pnpm build`: Create a production build of the website.
-   `pnpm type-check`: Check for TypeScript errors.

---

## 6. How to Get Help

-   **Architecture:** Refer to `docs/PLATFORM_ARCHITECTURE.md`.
-   **Installation Issues:** Refer to the (future) `TROUBLESHOOTING.md`.
-   **Ask Questions:** Don't hesitate to ask for clarification on any part of the project.

Welcome aboard!