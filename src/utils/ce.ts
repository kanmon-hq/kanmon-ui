import { defineCustomElement, type Component } from 'vue'

export interface CreateKanmonElementOptions {
  defaultTagName: string
  styleAttr?: string
  autoRegister?: boolean
}

function injectShadowDomProperties(sfc: Component, styleAttr: string) {
  if (typeof document === 'undefined' || document.head.querySelector(`style[${styleAttr}]`)) {
    return
  }
  const styles = (sfc as { styles?: string[] }).styles
  if (!Array.isArray(styles) || styles.length === 0) return

  const rules: string[] = []
  const propertyRegex = /@property\s+--[^{]+\{[^}]*\}/g
  for (const css of styles) {
    const matches = css.match(propertyRegex)
    if (matches) {
      rules.push(...matches)
    }
  }
  if (rules.length === 0) return

  const styleEl = document.createElement('style')
  styleEl.setAttribute(styleAttr, '')
  styleEl.textContent = rules.join('\n')
  document.head.appendChild(styleEl)
}

export function createKanmonElement(sfc: Component, options: CreateKanmonElementOptions) {
  const Element = defineCustomElement(sfc as Parameters<typeof defineCustomElement>[0])
  const styleAttr = options.styleAttr ?? `data-${options.defaultTagName}-properties`

  function register(tagName = options.defaultTagName) {
    if (typeof window !== 'undefined') {
      injectShadowDomProperties(sfc, styleAttr)
      if (!customElements.get(tagName)) {
        customElements.define(tagName, Element)
      }
    }
  }

  if (options.autoRegister !== false && typeof window !== 'undefined') {
    register()
  }

  return { Element, register }
}
