import { ERROR_MESSAGES } from "@/utils/constants";
import { apiAsyncHandler, isNotEmptyObject } from "@/utils/helpers";
import { SERVER } from "@/configs/env";

export const METHODS = {
  POST: "POST",
  GET: "GET",
  DELETE: "DELETE",
  PUT: "PUT",
  PATCH: "PATCH",
  HEAD: "HEAD",
  OPTIONS: "OPTIONS",
};

const client = async ({
  url = "",
  method = "GET",
  data = {},
  params = {},
  headers = {},
  ...rest
}: {
  method: string;
  url: string;
  headers?: Record<string, string>;
  data?: {
    params?: any;
    [key: string]: unknown;
  };
  params?: { [key: string]: any };
  rest?: Record<string, unknown>;
}) => {
  const baseUrl = SERVER.URL?.replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_SERVER_URL is not configured");
  }

  let fullUrl = `${baseUrl}/${url.replace(/^\/+/, "")}`;

  // Handle query params
  if (isNotEmptyObject(params)) {
    const queryParams = Object.fromEntries(
      Object.entries(params).map(([key, value]) => [key, String(value)]),
    );
    const queryString = new URLSearchParams(queryParams).toString();
    fullUrl += `?${queryString}`;
  }

  const fetchOptions: RequestInit = {
    method,
    headers: {
      ...(data instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...headers,
    },
    credentials: "include",
    ...rest,
  };

  if (data && method !== METHODS.GET) {
    fetchOptions.body = data instanceof FormData ? data : JSON.stringify(data);
  }

  return await apiAsyncHandler(
    async () => {
      const res = await fetch(fullUrl, fetchOptions);
      const isJSON = res.headers
        .get("Content-Type")
        ?.includes("application/json");
      const responseType = isJSON ? await res.json() : await res.text();

      if (res.ok) {
        return { status: res?.status, data: responseType };
      } else {
        const { data, error } = responseType || {};
        const status: number = res?.status;

        const message =
          responseType?.message ||
          ERROR_MESSAGES[String(status) as keyof typeof ERROR_MESSAGES] ||
          ERROR_MESSAGES.common;

        throw {
          status,
          message,
          data,
          apiError: error || {},
        };
      }
    },
    (error) => {
      throw error;
    },
  );
};

export default client;
