# RTSee Sample (`rtsee-sample`)

A clean starter Angular application powered by **RTSee** — ready to clone, rename, and extend into your own real-time product with multiplayer chat, AI agents, audio/video conferencing, authentication, and live user activity tracking.

## Quick Start

1. **Create an application on [rtsee.io](https://rtsee.io/applications)**
   - Sign in (or create an account) at `https://rtsee.io`.
   - Open **Applications** (`/applications`) and click **Add New Application**.
   - Enter your application name and origin URL (for local development, e.g. `http://localhost:4200`).
   - Copy the generated **Application ID** (`rtseeAppId`).

2. **Configure your `rtseeAppId`**
   - Open `src/environments/environment.ts` and `src/environments/environment.prod.ts`.
   - Replace `copy_your_rtsee_app_id_here` with your Application ID:
     ```ts
     export const environment = {
       production: false,
       rtseeAppId: 'your-application-uuid-here',
       wsUrl: 'https://api.rtsee.io',
       apiUrl: 'https://api.rtsee.io',
       uploadCompanionUrl: 'https://api.rtsee.io',
       ...
     };
     ```
   - By default, `rtsee-sample` connects to the production RTSee service (`https://api.rtsee.io`).

3. **Install dependencies and run locally**
   ```bash
   npm install
   npm start
   ```
   Open [http://localhost:4200](http://localhost:4200) in your browser.

## Full Tutorial & Documentation

- **How To Create a Project (Multi-Step Tutorial):** https://rtsee.io/tutorials/how-to-create-a-project
- **Platform Documentation:** https://rtsee.io/docs
- **Applications Console:** https://rtsee.io/applications
