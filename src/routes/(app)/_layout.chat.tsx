import { createFileRoute } from '@tanstack/react-router';
import ComingSoonComponent from '@/features/coming-soon/coming-soon.component.tsx';
import { MessageCircle } from 'lucide-react';

export const Route = createFileRoute('/(app)/_layout/chat')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ComingSoonComponent icon={MessageCircle} title={'Chat'} description={'Tính năng nhắn tin riêng tư, bảo mật đầu cuối sẽ sớm ra mắt!'} />;
}
