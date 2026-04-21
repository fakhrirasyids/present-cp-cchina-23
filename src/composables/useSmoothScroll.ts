export const HEADER_OFFSET = 118

export function useSmoothScroll() {
  function scrollToSection(href: string) {
    if (!href.startsWith('#')) {
      window.location.href = href
      return
    }

    if (href === '#top' || href === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const id = href.replace('#', '')
    const element = document.getElementById(id)
    if (!element) return

    const y = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    window.scrollTo({
      top: Math.max(0, y),
      behavior: 'smooth',
    })
  }

  return { scrollToSection, HEADER_OFFSET }
}