# Bitloom documentation site

Run with Node 24. Use `npm ci`, `npm test` and `npm run dev` for development. Build with `npm run build` and inspect with `npm run preview`.

For Vercel import this directory as its own project with the Vite preset and dist output. The root api directory supplies the transfer calculator. No external service or API keys are required.

## Content

The site lives at waffle-exe/bitloom. The Python package and issues live at dingra11/bitloom. src/project.js sets the project destinations. src/docs.jsx contains the Python, CLI, Studio, private GGUF and troubleshooting guides for bitloom-cli 0.11.0rc2. Add each new guide to the Vite inputs and give it an HTML entry for direct visits. The older 3/4/8-bit experiment and direct GGUF upgrade measurements describe separate workflows.

## Film

Keep public/media/bitloom-hd.mp4 and public/media/bitloom.webm in ordinary Git. The master stays in LFS and is excluded from the release bundle. The player uses H.264/AAC with fast start and falls back to VP9/Opus. The build checks for accidental LFS pointers. After deployment, load the home page and seek to 1:05. Check the media request returns video/mp4 and supports HTTP 206. Repeat with the MP4 blocked to exercise WebM. Reduced motion disables autoplay.
