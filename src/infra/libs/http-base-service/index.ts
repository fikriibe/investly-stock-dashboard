import type { AxiosInstance } from "axios";
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { toast } from "react-toastify";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { AuthService } from "../auth-services";
import {
  AppUseQueryOptions,
  AppUseMutationOptions,
  AppUseInfiniteQueryOptions,
} from "@infra/types";
import { BASE_URL } from "@infra/config";

type Config = {
  authService: AuthService;
  baseUrl?: string;
};

interface RequestConfig extends AxiosRequestConfig {}

export interface HttpResponseError<Data = any>
  extends AxiosError<{
    messages: Data;
    status: string;
  }> {}

const handleError = (error: AxiosError): void => {};

export abstract class HttpBaseClient {
  protected client: AxiosInstance;
  private _baseUrl: string;
  public authService: AuthService;

  constructor(config: Config) {
    this.client = axios.create({});
    this._baseUrl = `${BASE_URL}${config.baseUrl ?? ""}`;

    this.authService = config.authService;
    this._initializeRequestInterceptor();
    this._initializeResponseInterceptor();
  }

  private _initializeRequestInterceptor() {
    this.client.interceptors.request.use(
      // @ts-ignore
      async (config) => {
        const accessToken = await this.authService.getToken();
        const url = config.url;
        const params = config.params;
        const data = config.data;
        const timeout = config.timeout || 15000;

        return {
          ...config,
          params: params,
          data: data,
          url: url,
          headers: {
            ...config.headers,
            Accept: "application/json",
            Authorization: accessToken ? `Bearer ${accessToken}` : "",
          },
          timeout: timeout,
        };
      },
      (error) => {
        // Do something with request error
        return Promise.reject(error);
      }
    );
  }

  private _initializeResponseInterceptor() {
    this.client.interceptors.response.use(
      (response) => {
        if (response?.status >= 200 || response?.status < 400) {
          if (response?.data || response?.data >= 0) {
            return response?.data;
          }
          return response;
        }
      },
      (error: AxiosError) => {
        if (error?.request) {
          handleError(error);
        }
        if (error?.response?.status === 401) {
          //DO LOGOUT
        }
        if (
          error?.response?.status === 422 ||
          error?.response?.status === 404 ||
          error?.response?.status === 400
        ) {
          // @ts-ignore
          if (typeof error.response?.data?.messages === "string") {
            // @ts-ignore
            toast.error(error.response?.data?.messages);
          }
        }
        if (error?.response?.status === 500) {
          // @ts-ignore
          toast.error(error.response?.data?.messages);
        }
        return Promise.reject(error);
      }
    );
  }

  private createUrl(baseUrl: string, path: string): string {
    return baseUrl + path;
  }

  protected async get<T>(path: string, config?: RequestConfig): Promise<T> {
    const url = this.createUrl(this._baseUrl, path);
    const response = (await this.client.get(url, config)) as Promise<T>;

    return response;
  }

  protected post<T>(
    path: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<T> {
    const url = this.createUrl(this._baseUrl, path);
    return this.client.post(url, data, config);
  }

  protected put<T>(
    path: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<T> {
    const url = this.createUrl(this._baseUrl, path);
    return this.client.put(url, data, config);
  }

  protected patch<T>(
    path: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<T> {
    const url = this.createUrl(this._baseUrl, path);
    return this.client.patch(url, data, config);
  }

  protected delete<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    const url = this.createUrl(this._baseUrl, path);
    return this.client.delete(url, config);
  }

  protected withQuery<Req = unknown, Res = unknown, ResError = unknown>(
    queryKey: string,
    fetcher: (rest: Req) => Promise<Res>
  ) {
    const query = <TData = Res>(
      rest: Req,
      options?: AppUseQueryOptions<Res, TData, ResError> & {
        onSuccess?: (data: Res) => void;
        onError?: (err: HttpResponseError<ResError>) => void;
      }
    ) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      return useQuery(
        [`Q_${this._baseUrl}_${queryKey}`, rest],
        async () => {
          const fetcherResponse = await fetcher(rest)
            .then((res: Res) => {
              options?.onSuccess?.(res);
              return res;
            })
            .catch((err: HttpResponseError<ResError>) => {
              options?.onError?.(err);
              throw err;
            });

          return fetcherResponse;
        },
        { ...(options ?? {}), onSuccess: undefined, onError: undefined }
      );
    };

    const mutation = (options?: AppUseMutationOptions<Req, Res, ResError>) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      return useMutation(
        [`M_${this._baseUrl}_${queryKey}`],
        async (body) => await fetcher(body),
        {
          ...(options ?? {}),
          onMutate(variables) {
            options?.onMutate?.(variables);
          },
          onSettled(...props) {
            options?.onSettled?.(...props);
          },
        }
      );
    };

    const infiniteQuery = <TData = Res>(
      rest: Req,
      options?: AppUseInfiniteQueryOptions<Res, TData>
    ) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      return useInfiniteQuery(
        [`IQ_${this._baseUrl}_${queryKey}`, rest],
        async ({ pageParam }) => await fetcher({ ...rest, page: pageParam }),
        options ?? {}
      );
    };

    return Object.assign(fetcher, { query, mutation, infiniteQuery });
  }
}
