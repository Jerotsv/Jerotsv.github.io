import { describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { initialLang, useLang } from './lang'

const setNavigatorLang = (l: string) => vi.spyOn(navigator, 'language', 'get').mockReturnValue(l)

describe('idioma inicial', () => {
  it('manda el parámetro ?lang= de la URL', () => {
    localStorage.setItem('lang', 'es')
    window.history.replaceState(null, '', '/?lang=en')
    expect(initialLang()).toBe('en')
  })

  it('después, la preferencia guardada', () => {
    setNavigatorLang('en-US')
    localStorage.setItem('lang', 'es')
    expect(initialLang()).toBe('es')
  })

  it('después, el idioma del navegador', () => {
    setNavigatorLang('es-ES')
    expect(initialLang()).toBe('es')
    setNavigatorLang('de-DE')
    expect(initialLang()).toBe('en')
  })

  it('ignora valores no válidos', () => {
    setNavigatorLang('es-ES')
    window.history.replaceState(null, '', '/?lang=fr')
    localStorage.setItem('lang', 'xx')
    expect(initialLang()).toBe('es')
  })
})

describe('useLang', () => {
  it('al cambiar de idioma lo guarda, lo pone en la URL y en <html lang>', () => {
    setNavigatorLang('es-ES')
    const { result } = renderHook(() => useLang())
    act(() => result.current[1]('en'))
    expect(result.current[0]).toBe('en')
    expect(localStorage.getItem('lang')).toBe('en')
    expect(new URL(window.location.href).searchParams.get('lang')).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })
})
