# Portfolio made in Astro

> Landing Page made to showcase my skills

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                | Action                                           |
| :--------------------- | :----------------------------------------------- |
| `pnpm install`         | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help` | Get help using the Astro CLI                     |

# Setup Deploy to GCS Bucket

- make sure to setup gsutil first
- rename `example.deploy.sh` to `deploy.sh`
- change `<destination_bucket>` to correct bucket name
- run `pnpm deploy:site`

Page copy lives in `src/data/site.ts`.
