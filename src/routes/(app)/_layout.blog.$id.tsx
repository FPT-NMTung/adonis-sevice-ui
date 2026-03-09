import { createFileRoute } from '@tanstack/react-router';
import BlogDetailPage from '@/features/blog/blog-detail.page.tsx';
import BlogEditorPage from '@/features/blog/blog-editor.page.tsx';

type BlogDetailSearch = {
  edit?: boolean;
};

export const Route = createFileRoute('/(app)/_layout/blog/$id')({
  validateSearch: (search: Record<string, unknown>): BlogDetailSearch => ({
    edit: search.edit === true || search.edit === 'true',
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const { id } = Route.useParams();
  const { edit } = Route.useSearch();

  if (edit) {
    return <BlogEditorPage entryId={id} />;
  }
  return <BlogDetailPage entryId={id} />;
}
