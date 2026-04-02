export type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "INTERNAL_SERVER_ERROR";

export class ApiError extends Error {
  constructor(
    public readonly code: ApiErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function throwApiError(res: Response): Promise<never> {
  try {
    const json = await res.json();
    const { code, message } = json.error ?? {};

    throw new ApiError(
      code ?? "INTERNAL_SERVER_ERROR",
      message ?? res.statusText,
    );
  } catch (e) {
    if (e instanceof ApiError) throw e;
    throw new ApiError("INTERNAL_SERVER_ERROR", res.statusText);
  }
}

const BASE_URL = process.env.API_BASE_URL!;
const PROTECTION_BYPASS = process.env.API_PROTECTION_BYPASS!;

export function api(path: string, init?: RequestInit): Promise<Response> {
  return fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "x-vercel-protection-bypass": PROTECTION_BYPASS,
      ...init?.headers,
    },
  });
}
