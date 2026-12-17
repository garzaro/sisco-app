const CSRF_ENDPOINT = "/api/auth/csrf";

let token = null;
let headerName = "X-XSRF-TOKEN";
let pending = null;

async function loadCsrfToken(client) {
  const { data } = await client.get(CSRF_ENDPOINT);
  token = data.token;
  headerName = data.headerName || "X-XSRF-TOKEN";
  return { token, headerName };
}

export async function getCsrfToken(client) {
  if (token)
      return { token, headerName };
  if (!pending) pending = loadCsrfToken(client)
      .finally(() => {
          pending = null;
      });
  return pending;
}

export async function renovarTokenCsrf(client) {
  token = null;
  pending = null;
  return getCsrfToken(client);
}

export function clearCsrfToken() {
  token = null;
  pending = null;
}
