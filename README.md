Answers:

1. Why do we await params in Next.js 16?
We use `await params` because Next.js 16 handles route parameters asynchronously. We need to wait before accessing the slug.

2. When does loading.tsx show, and when does error.tsx show?
`loading.tsx` appears while the page is loading. `error.tsx` appears when an error occurs while loading or rendering the page.

3. Why must error.tsx start with "use client"?
Because `error.tsx` uses client-side features like button clicks and error recovery, which require a Client Component.