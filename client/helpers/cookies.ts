
export function setCookie(name: string, value: string) {
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

export function removeCookie(name: string) {
  document.cookie = `${name}=; expires=${new Date(0).toUTCString()}; path=/; SameSite=Lax`;
}

export function getCookie(name: string) {
  for(const cookie of document.cookie.split(";")) {
    const [cookieName, ...rest] = cookie.trim().split("=");
    if(cookieName === name) return decodeURIComponent(rest.join("="));
  }
  
  return null;
}
