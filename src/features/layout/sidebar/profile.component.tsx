import { Group, Menu } from '@mantine/core';
import { useNavigate } from '@tanstack/react-router';
import { Grip, LogOut } from 'lucide-react';
import { CsDescription, CsParagraph } from '@/components/text/cs-paragraph.tsx';
import CsButtonIcon from '@/components/buttons/cs-button-icon.tsx';

const ProfileComponent = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'User';

  const handleLogout = () => {
    localStorage.removeItem('username');
    localStorage.removeItem('token');
    void navigate({ to: '/login' });
  };

  const avatarLetter = username.charAt(0).toUpperCase();

  return (
    <div
      className={
        'dark:bg-dark-mode-bg-1 dark:border-dark-mode-border bg-light-mode-bg-1 border-light-mode-border flex w-full flex-row items-center justify-start gap-3 border-t p-4'
      }
    >
      <div
        className={
          'bg-primary-500 rounded-full flex h-10 w-10 items-center justify-center flex-shrink-0'
        }
      >
        <span className={'text-white font-bold text-sm'}>{avatarLetter}</span>
      </div>
      <div className={'flex w-full flex-row items-center justify-between min-w-0'}>
        <div className={'flex flex-col min-w-0'}>
          <CsParagraph className={'font-bold truncate'}>{username}</CsParagraph>
          <CsDescription className={'italic truncate'}>adonis-service</CsDescription>
        </div>
        <div className={'flex-shrink-0'}>
          <Menu position={'right'} width={200}>
            <Menu.Target>
              <Group>
                <CsButtonIcon icon={<Grip size={16} />} size={'sm'} />
              </Group>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Label>Tài khoản</Menu.Label>
              <Menu.Item color={'red'} leftSection={<LogOut size={15} />} onClick={handleLogout}>
                Đăng xuất
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
