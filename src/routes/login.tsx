import { createFileRoute, redirect } from '@tanstack/react-router';
import LoginPage from '@/features/auth/login/login.page.tsx';

export const Route = createFileRoute('/login')({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => ({
    redirect: (search.redirect as string) || undefined,
  }),
  beforeLoad: () => {
    const user = localStorage.getItem('username');
    if (user) {
      throw redirect({ to: '/dashboard' });
    }
  },
});

function RouteComponent() {
  const { redirect: redirectTo } = Route.useSearch();
  return <LoginPage search={{ redirect: redirectTo }} />;
}
