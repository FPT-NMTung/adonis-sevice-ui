import { ApiTypeBuilder } from '@/networks/api-request.ts';

export type RegisterResponse = {
  username: string;
  message: string;
};

export type RegisterRequest = {
  fullName: string;
  username: string;
  password: string;
};

export const apiRegister = new ApiTypeBuilder('/v1/auth/register', 'POST')
  .setRequest<RegisterRequest>()
  .setResponse<RegisterResponse>()
  .build();
