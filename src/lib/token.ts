import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from 'lib/constants/keys';

class Token {
  private isBrowser() {
    return typeof document !== 'undefined';
  }

  private getCookieOptions() {
    return 'samesite=lax; path=/';
  }

  private setCookie(name: string, value: string) {
    if (!this.isBrowser()) return;
    document.cookie = `${name}=${value}; ${this.getCookieOptions()}`;
  }

  private getCookie(name: string) {
    if (!this.isBrowser()) return null;

    const cookies = document.cookie
      .split(';')
      .map(c => c.trim().split('='))
      .reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {} as Record<string, string>);

    return cookies[name] ?? null;
  }

  private removeCookie(name: string) {
    if (!this.isBrowser()) return;
    document.cookie = `${name}=; Max-Age=0; ${this.getCookieOptions()}`;
  }

  public getToken(key: string) {
    return this.getCookie(key);
  }

  public setToken(key: string, token: string) {
    this.setCookie(key, token);
  }

  public removeToken(key: string) {
    this.removeCookie(key);
  }
}

export default new Token();
