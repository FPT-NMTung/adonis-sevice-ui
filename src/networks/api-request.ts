/**
 * Api Request Module
 *
 * @author AdonisGM
 * @version 1.0.0
 */

import toast from 'react-hot-toast';
import { router } from '@/router.ts';

type ApiHttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
type ApiHttpContentType = 'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data';

type Paging = {
  rowNum: number;
  totalRecord: number;
};

type PagingQuery = {
  page?: number;
  size?: number;
};

type UrlParams<TPath extends string> = TPath extends `${infer TFirstPath}/${infer TSecondPath}`
  ? TFirstPath | UrlParams<TSecondPath>
  : TPath;

type ExtractParamName<TUrl extends string> = {
  [TKey in UrlParams<TUrl> as TKey extends `:${infer TPath}` ? TPath : never]: string;
};

type IsStrictEmptyObject<T> = [keyof T] extends [never] ? true : false;

type ApiTypeBuilderResult<TApiUrl extends string, TApiRequest, TApiResponse, TApiQuery> = {
  url: TApiUrl;
  method: ApiHttpMethod;
  contentType: ApiHttpContentType;
  request: TApiRequest;
  response: TApiResponse;
  query: TApiQuery;
  params: ExtractParamName<TApiUrl>;
};

class ApiTypeBuilder<TApiUrl extends string, TApiRequest, TApiResponse, TApiQuery> {
  private readonly _url: TApiUrl;
  private readonly _method: ApiHttpMethod = 'GET';
  private readonly _contentType: ApiHttpContentType = 'application/json';
  private readonly _request: TApiRequest;
  private readonly _response: TApiResponse;
  private readonly _query: TApiQuery;
  private readonly _params: ExtractParamName<TApiUrl>;

  constructor(url: TApiUrl);
  constructor(url: TApiUrl, method: ApiHttpMethod);
  constructor(url: TApiUrl, method: ApiHttpMethod, contentType: ApiHttpContentType);
  constructor(url: TApiUrl, method?: ApiHttpMethod, contentType?: ApiHttpContentType) {
    this._url = url;
    if (method) this._method = method;
    if (contentType) this._contentType = contentType;
    this._request = {} as TApiRequest;
    this._response = {} as TApiResponse;
    this._query = {} as TApiQuery;
    this._params = {} as ExtractParamName<TApiUrl>;
  }

  public setRequest<TApiRequestNew extends TApiRequest>(): ApiTypeBuilder<TApiUrl, TApiRequestNew, TApiResponse, TApiQuery> {
    return this as any;
  }

  public setResponse<TApiResponseNew extends TApiResponse>(): ApiTypeBuilder<TApiUrl, TApiRequest, TApiResponseNew, TApiQuery> {
    return this as any;
  }

  public setQuery<TApiQueryNew extends TApiQuery>(): ApiTypeBuilder<TApiUrl, TApiRequest, TApiResponse, TApiQueryNew> {
    return this as any;
  }

  public build(): ApiTypeBuilderResult<TApiUrl, TApiRequest, TApiResponse, TApiQuery> {
    return {
      url: this._url,
      method: this._method,
      contentType: this._contentType,
      query: this._query,
      params: this._params,
      request: this._request,
      response: this._response,
    };
  }
}

type ApiRequestOptionsParams<TApiUrlParams> =
  IsStrictEmptyObject<TApiUrlParams> extends false
    ? { params: TApiUrlParams }
    : { params?: {} };

type ApiRequestOptionsQuery<TApiUrlQuery> =
  IsStrictEmptyObject<TApiUrlQuery> extends false
    ? { query: TApiUrlQuery }
    : { query?: {} };

type ApiRequestOptionsRequest<TApiRequest> =
  IsStrictEmptyObject<TApiRequest> extends false
    ? { request: TApiRequest }
    : { request?: {} };

type ApiRequestOptions<TApiUrlParams, TApiQuery, TApiRequest> =
  ApiRequestOptionsParams<TApiUrlParams> &
  ApiRequestOptionsQuery<TApiQuery> &
  ApiRequestOptionsRequest<TApiRequest>;

async function apiRequest<TApiUrl extends string, TApiRequest, TApiResponse, TApiQuery>(
  api: ApiTypeBuilderResult<TApiUrl, TApiRequest, TApiResponse, TApiQuery>,
  options: ApiRequestOptions<ExtractParamName<TApiUrl>, TApiQuery, TApiRequest>
) {
  const endpoint =
    import.meta.env.MODE === 'production'
      ? globalThis.location.origin + '/api'
      : (import.meta.env.VITE_APP_URL as string);

  let url = endpoint + api.url;
  url = appendQueryToUrl(url, options);
  url = replacePathVariables(url, options);

  const headers: Record<string, string> = {
    'Content-Type': api.contentType,
  };

  if (localStorage.getItem('token')) {
    headers['Authorization'] = `Bearer ${localStorage.getItem('token')}`;
  }

  const processBody =
    api.contentType === 'application/json'
      ? JSON.stringify(options.request)
      : (options.request as FormData);

  let response;

  try {
    response = await fetch(url, {
      method: api.method,
      headers: headers,
      body: api.method === 'GET' ? null : processBody,
    });
  } catch (error) {
    toast.error('Lỗi kết nối, vui lòng kiểm tra mạng.');
    throw new Error('Network error: ' + (error as Error).message);
  }

  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('username');
      localStorage.removeItem('token');
      await router.navigate({ to: '/login', search: {}, replace: true });
      throw new Error('Unauthorized');
    }

    try {
      const bodyError = await response.json();
      toast.error(bodyError?.message || 'Có lỗi xảy ra, vui lòng thử lại.');
    } catch {
      toast.error('Có lỗi xảy ra, vui lòng thử lại.');
    }

    throw new Error(`API call failed: ${response.statusText}`);
  }

  const bodyParse = await response.json();
  return bodyParse.data as TApiResponse;
}

function appendQueryToUrl<TApiUrl extends string, TApiRequest, TApiQuery>(
  url: string,
  options: ApiRequestOptions<ExtractParamName<TApiUrl>, TApiQuery, TApiRequest>
): string {
  if (options.params && Object.keys(options.params).length > 0) {
    for (const [key, param] of Object.entries<string>(options.params)) {
      url = url.replace(`:${key}`, param);
    }
  }
  return url;
}

function replacePathVariables<TApiUrl extends string, TApiRequest, TApiQuery>(
  url: string,
  options: ApiRequestOptions<ExtractParamName<TApiUrl>, TApiQuery, TApiRequest>
): string {
  const urlObj = new URL(url);
  if (options.query && Object.keys(options.query).length > 0) {
    for (const [key, param] of Object.entries(options.query)) {
      if (!urlObj.searchParams.get(key) && param !== undefined && param !== null) {
        urlObj.searchParams.append(key, String(param as string));
      }
    }
  }
  return urlObj.toString();
}

export type {
  Paging,
  PagingQuery,
  ApiHttpMethod,
  ApiHttpContentType,
  UrlParams,
  ExtractParamName,
  IsStrictEmptyObject,
  ApiTypeBuilderResult,
  ApiRequestOptions,
  ApiRequestOptionsParams,
  ApiRequestOptionsQuery,
  ApiRequestOptionsRequest,
};
export { ApiTypeBuilder, apiRequest };
