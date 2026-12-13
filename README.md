# Bitloom documentation site

Run with Node 24. Use `npm ci`, `npm test` and `npm run dev` for development. Build with `npm run build` and inspect with `npm run preview`.

For Vercel import this directory as its own project with the Vite preset and dist output. The root api directory supplies the transfer calculator. No external service or API keys are required.

## Release configuration

GitHub project dingra11/bitloom with default branch main. PyPI distribution bitloom-cli. Python imports use bitloom_cli. Console commands use bitloom. Publish the Python project and confirm both external links before deploying the site. src/project.js defines the repository and distribution name.

The site hosts the research PDF, benchmark CSVs and notices. All source links go to GitHub. Inline examples live in src/examples and mirror the Python repository. The samples use the public model base. Private corrections and weights are excluded.

The Python guide opens at /docs/ with /docs/python/ retained for earlier bookmarks. The CLI guide is /docs/cli/. Theme and footer motion preferences stay in local storage.
