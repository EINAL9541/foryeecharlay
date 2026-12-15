# Your Memory Lane Photos

Drop your real couple photos in this folder (`/public/photos/`) — for example:
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`
- `memory-4.jpg`
- `memory-5.jpg`
- `memory-6.jpg`

Then open `src/data/anniversaryConfig.ts` and update each `imageUrl` inside `memories`:

```ts
imageUrl: '/photos/memory-1.jpg',
```

The placeholder `.svg` illustrations currently shown will automatically give way to your real photos, and the small placeholder hint banner on Memory Lane will disappear once `.svg` paths are replaced!
