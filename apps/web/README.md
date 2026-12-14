# shipshot website

The homepage and the docs at `/docs`. Next.js, Tailwind, GSAP and shadcn/ui.

```sh
pnpm install
pnpm --filter web dev     # http://localhost:3000
pnpm --filter web build
```

| Folder | What is in it |
| --- | --- |
| `app/` | The pages and global styles |
| `components/home/` | Sections of the homepage |
| `components/docs/` | Sections of the docs |
| `components/ui/` | shadcn and Magic UI parts |

The sidebar on the docs page is LineSidebar from [React Bits](https://reactbits.dev).
