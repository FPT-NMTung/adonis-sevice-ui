import { createFileRoute } from '@tanstack/react-router';
import DashboardPage from '@/features/dashboard/dashboard.page.tsx';

export const Route = createFileRoute('/(app)/_layout/dashboard')({
  component: RouteComponent,
});

function RouteComponent() {
  return <DashboardPage />;
}
