import { createFileRoute } from '@tanstack/react-router';
import BlogListPage from '@/features/blog/blog-list.page.tsx';

export const Route = createFileRoute('/(app)/_layout/blog')({
  component: RouteComponent,
});

function RouteComponent() {
  return <BlogListPage />;
}
