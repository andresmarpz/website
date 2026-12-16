# Andrés Martínez

My personal site and blog, built with Next.js, TypeScript, Tailwind CSS and MDX.

![The homepage with my introduction and how I got into programming](.github/home.png)

## Run locally

Install [Bun](https://bun.sh/) and create an empty [Neon](https://neon.com/) database for blog view counts.

```sh
bun install
cp .env.example .env
```

Set `STORAGE_DATABASE_URL` in `.env` to the Neon connection string. Then apply the migration and start the site:

```sh
bunx drizzle-kit migrate
bun run dev
```

Open [localhost:3000](http://localhost:3000).

## License

The code is [MIT licensed](LICENSE). The writing and personal assets are excluded.
