declare module "@hotwired/turbo" {
  export const Turbo: any
}

declare module "@hotwired/turbo-rails" {
  export const Turbo: any
}

declare module "bootstrap" {
  export class Modal {
    constructor(element: HTMLElement, options?: any)
    static getOrCreateInstance(element: HTMLElement, options?: any): Modal
    static getInstance(element: HTMLElement): Modal | null
    toggle(): void
    show(): void
    hide(): void
  }
}
