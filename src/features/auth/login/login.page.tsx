import { createFormHook } from '@tanstack/react-form';
import { z } from 'zod';
import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { CircleUser, Heart } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import packageJson from '../../../../package.json';
import { fieldContext, formContext } from '@/components/form';
import FieldInputText from '@/components/form/fields/field-input-text.tsx';
import ButtonSubmit from '@/components/form/buttons/button-submit.tsx';
import ChangeTheme from '@/components/theme/change-theme.tsx';
import { CsDescription, CsHeader } from '@/components/text/cs-paragraph.tsx';
import { apiLogin, LoginRequest } from '@/features/auth/login/login.network.ts';
import { apiRequest } from '@/networks/api-request.ts';

const { useAppForm } = createFormHook({
  fieldComponents: { FieldInputText },
  formComponents: { ButtonSubmit },
  fieldContext,
  formContext,
});

const LoginPage = (props: { search: { redirect?: string } }) => {
  const navigate = useNavigate();
  const [savedUsername, setSavedUsername] = useState(() => {
    return localStorage.getItem('savedUsername')?.trim() || '';
  });

  const mutation = useMutation({
    mutationFn: async (data: LoginRequest) => {
      return await apiRequest(apiLogin, { request: data });
    },
    onSuccess: async (res) => {
      localStorage.setItem('savedUsername', res.username);
      localStorage.setItem('username', res.username);
      localStorage.setItem('token', res.token);
      await navigate({ to: props.search.redirect || '/dashboard' });
    },
  });

  const form = useAppForm({
    defaultValues: {
      username: savedUsername,
      password: '',
    },
    validators: {
      onSubmit: z.object({
        username: z.string().nonempty('Vui lòng nhập tên đăng nhập'),
        password: z.string().nonempty('Vui lòng nhập mật khẩu'),
      }),
    },
    onSubmit: async (data) => {
      return await mutation.mutateAsync(data.value);
    },
  });

  return (
    <div className={'dark:bg-dark-mode-bg-1 bg-light-mode-bg-1 flex h-screen w-screen flex-row gap-6 p-6'}>
      {/* Decorative left panel */}
      <div className={'hidden h-full flex-1 lg:block'}>
        <div className={'relative h-full rounded-4xl p-2'}>
          <div className={'bg-gradient-to-br from-primary-400 to-primary-700 h-full w-full overflow-hidden rounded-3xl flex flex-col items-center justify-center p-10'}>
            <div className={'bg-white/20 rounded-full p-4 mb-6'}>
              <Heart className={'text-white h-12 w-12'} />
            </div>
            <h1 className={'text-4xl font-bold text-white mb-3'}>Adonis Service</h1>
            <p className={'text-primary-100 text-center text-sm max-w-xs leading-relaxed'}>
              Nền tảng số all-in-one dành cho bạn — Chat, Mạng xã hội, Quản lý tài chính và Blog cá nhân.
            </p>
            <div className={'mt-8 flex flex-col gap-3 w-full max-w-xs'}>
              {['💬 Chat riêng tư & bảo mật', '👥 Mạng xã hội nhỏ gọn', '💰 Quản lý tài chính cá nhân', '✍️ Viết blog cá nhân'].map((item) => (
                <div key={item} className={'flex items-center gap-3 bg-white/10 rounded-lg px-4 py-2'}>
                  <span className={'text-white text-sm'}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className={'flex h-full w-full flex-col justify-between lg:w-[460px]'}>
        <div className={'flex flex-col gap-6'}>
          <div className={'flex items-start justify-between'}>
            <div>
              <CsHeader level={1}>Chào mừng trở lại!</CsHeader>
              <CsDescription className={'mt-1'}>Đăng nhập vào tài khoản Adonis Service của bạn</CsDescription>
            </div>
            <ChangeTheme />
          </div>

          <div className={'flex w-full flex-col items-center justify-center'}>
            <form
              className={'flex w-full flex-col gap-1'}
              onSubmit={async (e) => {
                e.preventDefault();
                await form.handleSubmit();
              }}
            >
              {!savedUsername && (
                <form.AppField
                  name="username"
                  validators={{
                    onChange: z.string().nonempty('Vui lòng nhập tên đăng nhập'),
                  }}
                >
                  {(field) => (
                    <field.FieldInputText
                      isRequired
                      className={'mt-2'}
                      label={'Tên đăng nhập'}
                      placeholder={'Nhập tên đăng nhập...'}
                    />
                  )}
                </form.AppField>
              )}

              {savedUsername && (
                <div className={'mt-2 flex flex-col items-center gap-2 mb-2'}>
                  <div className={'bg-primary-100 dark:bg-primary-1200 rounded-full p-3'}>
                    <CircleUser className={'text-primary-500 h-10 w-10'} />
                  </div>
                  <p className={'text-sm font-semibold text-gray-800 dark:text-gray-200'}>{savedUsername}</p>
                  <button
                    className={'text-xs text-primary-500 hover:underline'}
                    type={'button'}
                    onClick={() => {
                      setSavedUsername('');
                      localStorage.removeItem('savedUsername');
                      form.setFieldValue('username', '');
                    }}
                  >
                    Đổi tài khoản
                  </button>
                </div>
              )}

              <form.AppField
                name="password"
                validators={{
                  onChange: z.string().nonempty('Vui lòng nhập mật khẩu'),
                }}
              >
                {(field) => (
                  <field.FieldInputText
                    isRequired
                    className={'mt-2'}
                    label={'Mật khẩu'}
                    placeholder={'Nhập mật khẩu...'}
                    type={'password'}
                  />
                )}
              </form.AppField>

              <form.AppForm>
                <div className={'flex flex-col items-stretch mt-4'}>
                  <form.ButtonSubmit className={'w-full'}>Đăng nhập</form.ButtonSubmit>
                </div>
              </form.AppForm>
            </form>
          </div>

          <div className={'text-center'}>
            <CsDescription>
              Chưa có tài khoản?{' '}
              <Link className={'text-primary-500 hover:underline font-medium'} to={'/register'}>
                Đăng ký ngay
              </Link>
            </CsDescription>
          </div>
        </div>

        <div>
          <div className={'text-start text-xs text-gray-500 italic dark:text-gray-400'}>
            <CsDescription>
              © {new Date().getFullYear()} Adonis Service · v{packageJson.version}
            </CsDescription>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
