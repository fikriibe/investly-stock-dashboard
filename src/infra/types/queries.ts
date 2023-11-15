import {
  UseInfiniteQueryOptions,
  UseMutationOptions,
  UseQueryOptions,
} from "@tanstack/react-query";
import { HttpResponseError } from "../libs/http-base-service";

export interface AppUseQueryOptions<Res = any, TData = Res, ResError = unknown>
  extends UseQueryOptions<Res, HttpResponseError<ResError>, TData, any> {}

export interface AppUseInfiniteQueryOptions<Res = any, TData = Res>
  extends UseInfiniteQueryOptions<Res, HttpResponseError, TData, Res, any> {}

export interface AppUseMutationOptions<
  Req = unknown,
  Res = unknown,
  ResError = unknown
> extends UseMutationOptions<Res, HttpResponseError<ResError>, Req> {
  withConfirmation?: boolean;
  withLoading?: boolean;
}
