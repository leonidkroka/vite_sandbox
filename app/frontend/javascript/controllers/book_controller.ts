import { Controller } from '@hotwired/stimulus'
import * as Turbo from "@hotwired/turbo"
import { Modal } from "bootstrap"

export default class extends Controller {
  static values = { url: String }

  declare urlValue: string

  connect() {}

  preview() {
    fetch(this.urlValue, {
      headers: { 'Accept': 'text/vnd.turbo-stream.html' }
    })
      .then(response => response.text())
      .then(html => {
        const turboRails = Turbo as any
        turboRails.renderStreamMessage(html)
      })
      .finally(() => {
        const modalElement = document.getElementById('book-modal') as HTMLElement
        if (modalElement) {
          const modal = Modal.getOrCreateInstance(modalElement)
          modal.toggle()
        }
      })
  }
}
