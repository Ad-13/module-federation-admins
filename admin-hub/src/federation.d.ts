declare module 'remoteAdminA/AdminAApp' {
  export function mount(el?: HTMLElement, isStandalone: boolean, basePath: string): void;
  export function unmount(): void;
}

declare module 'remoteAdminB/AdminBApp' {
  export function mount(el?: HTMLElement, isStandalone: boolean, basePath: string): void;
  export function unmount(): void;
}
