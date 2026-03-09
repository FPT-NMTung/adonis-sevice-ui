import { ApiTypeBuilder } from '@/networks/api-request.ts';

export type LoginResponse = {
  username: string;
  token: string;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export const apiLogin = new ApiTypeBuilder('/v1/auth/login', 'POST')
  .setRequest<LoginRequest>()
  .setResponse<LoginResponse>()
  .build();
