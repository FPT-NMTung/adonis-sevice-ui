import { createFileRoute } from '@tanstack/react-router';
import BlogEditorPage from '@/features/blog/blog-editor.page.tsx';

export const Route = createFileRoute('/(app)/_layout/blog/new')({
  component: RouteComponent,
});

function RouteComponent() {
  return <BlogEditorPage />;
}
