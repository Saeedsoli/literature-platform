# Literature Platform

This repository contains the complete technical infrastructure for the "Literature Service Platform," a modern, headless ecosystem for creative content.

---

## Overview

This is a monorepo managed with `pnpm` workspaces, containing two primary packages:
1.  `platform/apps/web`: A Next.js 14 application that serves as the frontend.
2.  `platform/packages/sanity-studio`: The Sanity.io studio for content management.

This platform is designed to be the central hub for various creative products, starting with the companion content for the book "Narrative Architecture."

## Quick Start

### Prerequisites
-   Node.js v18+
-   pnpm v8+

### Steps

1.  **Install Dependencies:**
    ```bash
    pnpm install
    ```

2.  **Set Up Environment Variables:**
    Copy `platform/apps/web/.env.example` to `platform/apps/web/.env.local` and fill in your Sanity project ID. Do the same for `platform/packages/sanity-studio/.env.local`.

3.  **Run Development Servers:**

    -   To run the Next.js app:
        ```bash
        pnpm dev
        ```
        (Available at `http://localhost:3000`)

    -   To run the Sanity Studio:
        ```bash
        pnpm dev:studio
        ```
        (Available at `http://localhost:3333`)

---

## Project Structure

-   `/platform/apps/web`: The main Next.js frontend application.
-   `/platform/packages/sanity-studio`: The Sanity.io content management studio.
-   `/docs/`: Technical and architectural documentation for the platform.
-   `/.github/`: CI/CD workflows and automation.

For a full guide on installation and deployment, please refer to the documentation in the `docs/` directory.

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.