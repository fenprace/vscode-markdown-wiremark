// @wiremark/core ships plain JS without typings; declare only what we use.
declare module '@wiremark/core' {
  export interface RenderOptions {
    theme?: 'light' | 'dark';
    embedFont?: boolean;
  }

  export function render(
    source: string,
    options?: RenderOptions,
  ): { svg: string; diagnostics: unknown[] };
}
