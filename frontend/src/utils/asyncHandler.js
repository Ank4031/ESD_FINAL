/**
 * Wraps an API call so callers never need try/catch.
 * Usage: const { data, error } = await fetchMyBills()
 * The backend sends errors as { status, message }.
 */
export const asyncHandler =
  (requestFn) =>
  async (...args) => {
    try {
      const response = await requestFn(...args)
      return { data: response.data, error: null }
    } catch (error) {
      const message = error.response
        ? error.response.data?.message ?? `Request failed (${error.response.status})`
        : 'Unable to reach the server'
      return { data: null, error: message }
    }
  }
