import type { AxiosInstance } from "axios";
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { AuthService } from "../auth-services";
import {
  AppUseQueryOptions,
  AppUseMutationOptions,
  AppUseInfiniteQueryOptions,
} from "@infra/types";
import { API_URL } from "@infra/config";
import { InvestlyApiResponse } from "@type/api";
import { UserAccountServiceType } from "@infra/services/user-account/type";
import EventEmitter from "events";
import { ROUTES } from "src/routes";

const emitter = new EventEmitter();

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

// const handleError = (error: AxiosError): void => {};

export abstract class HttpBaseClient {
  protected client: AxiosInstance;
  private _baseUrl: string;
  public authService: AuthService;
  private _isGetNewToken: boolean;

  constructor(config: Config) {
    this.client = axios.create({});
    this._baseUrl = `${API_URL}${config.baseUrl ?? ""}`;
    this._isGetNewToken = false;
    this.authService = config.authService;
    this._initializeRequestInterceptor();
    this._initializeResponseInterceptor();
  }

  private async _getNewToken() {
    this._isGetNewToken = true;
    try {
      const refresh_token = this.authService.getRefreshToken();
      const response = await this.post<
        InvestlyApiResponse<UserAccountServiceType.UserCredential>
      >("v1/refresh-token", { refresh_token }, { baseURL: API_URL });

      this.authService.setCredential(response.data);
      emitter.emit("FINISH-GET-TOKEN", true);
    } catch (e) {
      emitter.emit("FINISH-GET-TOKEN", false);
      this.authService.removeCredential();
      // TODO: NEED TEST
      window.location.href = ROUTES.LOGIN;
    } finally {
      this._isGetNewToken = false;
    }
  }

  private _initializeRequestInterceptor() {
    this.client.interceptors.request.use(
      // @ts-ignore
      async (config) => {
        const url = config.url;
        const params = config.params;
        const data = config.data;
        const timeout = config.timeout || 15000;
        const expiredAt = (await this.authService.getExpiredAt()) ?? "";

        //#region get refresh token
        if (
          !url?.includes("refresh-token") &&
          new Date().getTime() >= new Date(expiredAt).getTime()
        ) {
          try {
            if (!this._isGetNewToken) {
              await this._getNewToken();
            } else {
              await new Promise((resolve, reject) =>
                emitter.addListener("FINISH-GET-TOKEN", (status) =>
                  status ? resolve("") : reject()
                )
              );
            }
          } catch (err) {}
        }
        //#endregion

        // GET TOKEN
        const accessToken = await this.authService.getToken();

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
        // if (error?.request) {
        //   handleError(error);
        // }
        if (error?.response?.status === 401) {
          //DO LOGOUT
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
    const url = this.createUrl(config?.baseURL ?? this._baseUrl, path);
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
