import {
  SECTION_ERROR_MESSAGE,
  apiSuccessSchema,
  newsSectionSchema,
  type NewsSection
} from "@dashboard/contracts";

const newsSectionResponseSchema = apiSuccessSchema(newsSectionSchema);
const NEWS_REFRESH_TIMEOUT_MS = 20_000;

export async function loadNewsSection(
  options: Readonly<{ refresh?: boolean }> = {},
  fetchImpl: typeof fetch = fetch,
  signal?: AbortSignal
): Promise<NewsSection> {
  const query = options.refresh === true ? "?refresh=1" : "";
  const timeout = new AbortController();
  const timeoutId =
    options.refresh === true && signal === undefined
      ? setTimeout(() => {
          timeout.abort();
        }, NEWS_REFRESH_TIMEOUT_MS)
      : undefined;
  const requestSignal = signal ?? (timeoutId !== undefined ? timeout.signal : undefined);

  try {
    const response = await fetchImpl(`/api/v1/news${query}`, {
      cache: "no-store",
      credentials: "same-origin",
      headers: { Accept: "application/json" },
      ...(requestSignal ? { signal: requestSignal } : {})
    });

    if (!response.ok) {
      return { status: "error", message: SECTION_ERROR_MESSAGE };
    }

    const parsed = newsSectionResponseSchema.safeParse(await response.json());
    return parsed.success ? parsed.data.data : { status: "error", message: SECTION_ERROR_MESSAGE };
  } catch (error) {
    if (isAbortError(error) && signal) {
      throw error;
    }

    return { status: "error", message: SECTION_ERROR_MESSAGE };
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  }
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}
