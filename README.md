# Andrés Martínez

My personal site and blog, built with Next.js, TypeScript, Tailwind CSS and MDX.

![The homepage with my introduction and how I got into programming](.github/home.png)

## Run locally

Install [Bun](https://bun.sh/).

```sh
bun install
bun run dev
```

Open [localhost:3000](http://localhost:3000). View counts are hidden until you configure a database.

For blog views, copy `.env.example` to `.env`, set `STORAGE_DATABASE_URL` to an empty [Neon](https://neon.com/) database, then apply the migration and restart the site:

```sh
bunx drizzle-kit migrate
bun run dev
```


## License

The code is [MIT licensed](LICENSE). The writing and personal assets are excluded.
