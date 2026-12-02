# Entrodles

Next.js homepage recreation integrated into this Next.js application.

Run npm run dev -- --port 4174 and open http://localhost:4174.

Run npm run build for a production build, then npm run start -- --port 4174.

The homepage is app/page.tsx, with reference markup in app/content/homepage.html. The root layout loads the original styles from public/assets. All fonts, images, and styles are local. Interactive controls are in app/interactions.js.

Documentation and other destination links open the official websites. Newsletter registration is not connected to a backend.

Run npm test while the app is running on port 4174 to verify desktop/mobile rendering and controls in installed Chrome.
