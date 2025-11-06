# Platform Architecture

This document provides a complete architectural overview of the Literature Platform.

---

## 1. System Overview

The Literature Platform is a modern web application built on the JAMstack philosophy, designed for performance, scalability, and maintainability. It consists of a decoupled frontend and a headless content management system (CMS).

**Core Philosophy:**
-   **Headless/Decoupled:** The frontend is completely separate from the backend content layer.
-   **API-Driven:** All communication between layers happens via APIs.
-   **Managed Services:** We prioritize SaaS and managed services (like Sanity and Vercel) to reduce maintenance overhead.

---

## 2. High-Level Architecture
User's Browser
|
v
Vercel CDN (Edge Network)
|
v
Next.js Application (Frontend Layer)
| (fetches data from Sanity API)
v
Sanity.io API (Content Layer)
|
v
Sanity Studio (Content Management Interface)


---

## 3. Technology Stack

| Layer        | Technology   | Role                                        |
|--------------|--------------|---------------------------------------------|
| **Frontend** | Next.js 14   | React framework for the user interface.     |
|              | TypeScript   | For type safety and robust code.            |
|              | Tailwind CSS | For rapid, utility-first styling.           |
| **Hosting**  | Vercel       | Deployment and hosting of the Next.js app.  |
| **Content**  | Sanity.io    | Headless CMS for all platform content.      |

---

## 4. Monorepo Structure (`platform/`)

The technical platform is managed as a monorepo using pnpm workspaces.

-   `platform/apps/web`: The main Next.js application visible to users.
-   `platform/packages/sanity-studio`: The configuration and schemas for the Sanity.io content studio.
-   `platform/packages/ui`: (Future) A shared component library.
-   `platform/packages/config`: (Future) Shared configurations like ESLint or Prettier.

---

## 5. Data Flow and Rendering

-   **Rendering Strategy:** Primarily **Static Site Generation (SSG)** with **Incremental Static Regeneration (ISR)**. Pages are pre-built at build time for maximum performance and re-generated in the background as content updates.
-   **Data Flow:** The Next.js app fetches all content from the Sanity.io GraphQL/GROQ API during the build process and for revalidation. There is no direct database access from the frontend.
-   **Content Management:** All content, including book supplements, articles, and podcasts, is managed through the Sanity Studio.

This architecture ensures a fast, secure, and scalable platform that is easy to maintain and extend.