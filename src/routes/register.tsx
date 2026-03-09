import { createFileRoute, redirect } from '@tanstack/react-router';
import RegisterPage from '@/features/auth/register/register.page.tsx';

export const Route = createFileRoute('/register')({
  component: RouteComponent,
  beforeLoad: () => {
    const user = localStorage.getItem('username');
    if (user) {
      throw redirect({ to: '/dashboard' });
    }
  },
});

function RouteComponent() {
  return <RegisterPage />;
}
