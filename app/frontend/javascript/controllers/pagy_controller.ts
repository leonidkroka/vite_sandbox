import { Controller } from '@hotwired/stimulus'
import { useIntersection } from 'stimulus-use'
import * as Turbo from "@hotwired/turbo"

export default class extends Controller {
  static values = { url: String, loading: Boolean }

  declare urlValue: string
  declare loadingValue: boolean

  connect() {
    useIntersection(this)
  }

  appear() {
    if (this.loadingValue) return
    this.loadMore()
  }

  loadMore() {
    this.loadingValue = true
    fetch(this.urlValue, {
      headers: { 'Accept': 'text/vnd.turbo-stream.html' }
    })
      .then(response => response.text())
      .then(html => {
        const turboRails = Turbo as any
        turboRails.renderStreamMessage(html)
      })
      .finally(() => {
        this.loadingValue = false
      })
  }
}
