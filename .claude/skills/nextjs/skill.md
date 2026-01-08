# Next.js Skill

## Overview
This skill provides comprehensive guidance for working with Next.js applications, including setup, configuration, development best practices, and optimization strategies.

## Scope
- Next.js project initialization and configuration
- Server-side rendering (SSR) and static generation (SSG)
- API routes and middleware
- File-based routing system
- Image and font optimization
- Authentication and security
- Deployment strategies
- Performance optimization
- Testing and debugging

## Key Capabilities

### 1. Project Setup
- Initialize new Next.js projects with `create-next-app`
- Configure TypeScript support
- Set up ESLint and Prettier
- Configure environment variables
- Customize webpack and Babel configurations

### 2. Routing & Navigation
- Understand the App Router (next 13+) and Pages Router
- Implement dynamic routes with catch-all segments
- Handle optional catch-all routes
- Create nested layouts for shared UI
- Implement client-side navigation with Link component

### 3. Rendering Strategies
- **Server-Side Rendering (SSR)**: Use `getServerSideProps` in Pages Router or async components in App Router
- **Static Site Generation (SSG)**: Use `getStaticProps` and `getStaticPaths` for static pages
- **Incremental Static Regeneration (ISR)**: Update static pages at runtime
- **Client-Side Rendering**: Use `useEffect` for dynamic data fetching

### 4. API Development
- Create API routes in `/api` directory
- Handle HTTP methods (GET, POST, PUT, DELETE)
- Implement middleware for request/response processing
- Error handling and validation
- Rate limiting and authentication

### 5. Data Fetching
- Server-side data fetching with async/await
- Client-side data fetching with React hooks
- SWR and React Query integration
- Caching strategies and revalidation
- Handling loading and error states

### 6. Performance Optimization
- Image optimization with `next/image`
- Font optimization with `next/font`
- Code splitting and lazy loading
- Dynamic imports with `next/dynamic`
- Font preloading and optimization
- Database query optimization

### 7. Security Best Practices
- Environment variable management (.env.local, .env.production)
- API route authentication and authorization
- CSRF protection
- XSS prevention with React's built-in escaping
- SQL injection prevention with parameterized queries
- Secure cookie handling

### 8. Authentication
- NextAuth.js integration for authentication
- OAuth provider setup (Google, GitHub, etc.)
- JWT token management
- Session management
- Protected routes and API endpoints

### 9. Deployment
- Vercel deployment (native Next.js platform)
- Self-hosted deployment (Docker, Node.js)
- Build optimization for production
- Environment configuration for different stages
- Monitoring and error tracking

### 10. Advanced Topics
- Streaming responses and Suspense boundaries
- Middleware for request processing
- Edge functions and Edge Runtime
- Database integrations (Prisma, Drizzle)
- Real-time features with WebSockets
- Internationalization (i18n)

## Common Patterns

### Protected Routes
```typescript
// middleware.ts
import { withAuth } from "next-auth/middleware";

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};

export default withAuth(function middleware(req) {
  // middleware logic
});
```

### Server Component Data Fetching
```typescript
// app/products/page.tsx
async function ProductsPage() {
  const products = await fetchProducts();

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### API Route with Authentication
```typescript
// pages/api/protected.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getSession({ req });

  if (!session) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Handle request
  res.status(200).json({ data: 'Protected data' });
}
```

## Best Practices
- Use Server Components by default; opt-in to Client Components where needed
- Implement proper error boundaries and error handling
- Use TypeScript for type safety and better DX
- Optimize bundle size by monitoring with `next/bundle-analyzer`
- Implement proper logging and error tracking
- Use environment variables for configuration
- Test thoroughly with unit, integration, and e2e tests
- Monitor Core Web Vitals and performance metrics
- Keep dependencies up to date
- Document API contracts and data models

## Common Gotchas
- Remember that `next/link` does NOT require `onClick` handlers for navigation
- Avoid using `window` object in Server Components (causes hydration mismatch)
- Be aware of ISR timing; invalidation happens after the TTL expires
- API routes are not directly accessible from the client in newer Next.js versions without proper routing
- Middleware runs on Edge Runtime (different from Node.js runtime)
- Image optimization requires proper `width` and `height` props

## Useful Resources
- [Next.js Official Documentation](https://nextjs.org/docs)
- [Next.js Learning Resources](https://nextjs.org/learn)
- [Vercel Deployment Documentation](https://vercel.com/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Next.js Examples Repository](https://github.com/vercel/next.js/tree/canary/examples)

## Questions to Ask Before Starting
1. What version of Next.js will be used? (App Router vs Pages Router)
2. What is the primary rendering strategy needed? (SSR, SSG, ISR, or CSR)
3. Do you need authentication? If so, which providers?
4. What database will be used?
5. What are the performance requirements?
6. Will this be deployed on Vercel or self-hosted?
7. Do you need internationalization support?
8. What monitoring and error tracking tools will be used?
