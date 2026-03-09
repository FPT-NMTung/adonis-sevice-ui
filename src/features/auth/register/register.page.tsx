import { createFormHook } from '@tanstack/react-form';
import { z } from 'zod';
import { useNavigate } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { Heart, UserPlus } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import packageJson from '../../../../package.json';
import { fieldContext, formContext } from '@/components/form';
import FieldInputText from '@/components/form/fields/field-input-text.tsx';
import ButtonSubmit from '@/components/form/buttons/button-submit.tsx';
import ChangeTheme from '@/components/theme/change-theme.tsx';
import { CsDescription, CsHeader } from '@/components/text/cs-paragraph.tsx';
import { apiRegister, RegisterRequest } from '@/features/auth/register/register.network.ts';
import { apiRequest } from '@/networks/api-request.ts';
import toast from 'react-hot-toast';

const { useAppForm } = createFormHook({
  fieldComponents: { FieldInputText },
  formComponents: { ButtonSubmit },
  fieldContext,
  formContext,
});

const RegisterPage = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (data: RegisterRequest) => {
      return await apiRequest(apiRegister, { request: data });
    },
    onSuccess: async () => {
      toast.success('Đăng ký thành công! Vui lòng đăng nhập.');
      await navigate({ to: '/login', search: {} });
    },
  });

  const form = useAppForm({
    defaultValues: {
      fullName: '',
      username: '',
      password: '',
    },
    validators: {
      onSubmit: z.object({
        fullName: z.string().nonempty('Vui lòng nhập họ tên'),
        username: z.string().min(3, 'Tên đăng nhập phải có ít nhất 3 ký tự'),
        password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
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
          <div className={'bg-gradient-to-br from-primary-300 to-primary-600 h-full w-full overflow-hidden rounded-3xl flex flex-col items-center justify-center p-10'}>
            <div className={'bg-white/20 rounded-full p-4 mb-6'}>
              <Heart className={'text-white h-12 w-12'} />
            </div>
            <h1 className={'text-4xl font-bold text-white mb-3'}>Tham gia ngay!</h1>
            <p className={'text-primary-100 text-center text-sm max-w-xs leading-relaxed'}>
              Tạo tài khoản Adonis Service để trải nghiệm tất cả các tính năng tuyệt vời.
            </p>
            <div className={'mt-8 bg-white/10 rounded-2xl p-6 w-full max-w-xs'}>
              <p className={'text-white text-xs text-center font-medium mb-4'}>✨ Miễn phí hoàn toàn</p>
              <div className={'flex flex-col gap-2'}>
                {['Không giới hạn tin nhắn', 'Đăng tải hình ảnh & video', 'Theo dõi tài chính cá nhân', 'Viết blog không giới hạn'].map((item) => (
                  <div key={item} className={'flex items-center gap-2'}>
                    <span className={'text-primary-200 text-xs'}>✓</span>
                    <span className={'text-white text-xs'}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className={'flex h-full w-full flex-col justify-between lg:w-[460px]'}>
        <div className={'flex flex-col gap-5'}>
          <div className={'flex items-start justify-between'}>
            <div>
              <div className={'flex items-center gap-2 mb-1'}>
                <UserPlus className={'text-primary-500 h-5 w-5'} />
                <CsHeader level={1}>Tạo tài khoản</CsHeader>
              </div>
              <CsDescription>Điền thông tin để đăng ký tài khoản Adonis Service</CsDescription>
            </div>
            <ChangeTheme />
          </div>

          <div className={'flex w-full flex-col'}>
            <form
              className={'flex w-full flex-col gap-1'}
              onSubmit={async (e) => {
                e.preventDefault();
                await form.handleSubmit();
              }}
            >
              <form.AppField
                name="fullName"
                validators={{
                  onChange: z.string().nonempty('Vui lòng nhập họ tên'),
                }}
              >
                {(field) => (
                  <field.FieldInputText
                    isRequired
                    className={'mt-2'}
                    label={'Họ và tên'}
                    placeholder={'Nguyễn Văn A...'}
                  />
                )}
              </form.AppField>

              <form.AppField
                name="username"
                validators={{
                  onChange: z.string().min(3, 'Tên đăng nhập phải có ít nhất 3 ký tự'),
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

              <form.AppField
                name="password"
                validators={{
                  onChange: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
                }}
              >
                {(field) => (
                  <field.FieldInputText
                    isRequired
                    className={'mt-2'}
                    label={'Mật khẩu'}
                    placeholder={'Tối thiểu 6 ký tự...'}
                    type={'password'}
                  />
                )}
              </form.AppField>

              <form.AppForm>
                <div className={'flex flex-col items-stretch mt-4'}>
                  <form.ButtonSubmit className={'w-full'}>Đăng ký</form.ButtonSubmit>
                </div>
              </form.AppForm>
            </form>
          </div>

          <div className={'text-center'}>
            <CsDescription>
              Đã có tài khoản?{' '}
              <Link className={'text-primary-500 hover:underline font-medium'} to={'/login'}>
                Đăng nhập
              </Link>
            </CsDescription>
          </div>
        </div>

        <div>
          <CsDescription className={'italic'}>
            © {new Date().getFullYear()} Adonis Service · v{packageJson.version}
          </CsDescription>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
