import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { profile } from '../src/data/profile'

const url = profile.siteUrl
const doc = new DOMParser().parseFromString(readFileSync('index.html', 'utf8'), 'text/html')
const attr = (selector: string, name: string) =>
  [...doc.querySelectorAll(selector)].map((el) => el.getAttribute(name))

describe('이동 페이지 index.html', () => {
  it('목적지는 새 명함 주소다', () => {
    expect(url).toBe('https://corelink-site.vercel.app/card/')
  })

  it('canonical 과 og:url 이 명함 주소다', () => {
    expect(attr('link[rel="canonical"]', 'href')).toEqual([url])
    expect(attr('meta[property="og:url"]', 'content')).toEqual([url])
  })

  it('meta refresh 는 noscript 안에만 있다', () => {
    const all = 'meta[http-equiv="refresh"]'
    expect(attr(all, 'content')).toEqual([`0; url=${url}`])
    expect(attr(`noscript ${all}`, 'content')).toEqual([`0; url=${url}`])
  })

  it('스크립트는 쿼리와 해시를 붙여 명함 주소로 보낸다', () => {
    const scripts = [...doc.querySelectorAll('script')].map((el) => el.textContent ?? '')
    expect(scripts.map((s) => s.trim())).toEqual([`location.replace('${url}' + location.search + location.hash)`])

    const location = { search: '?ref=a', hash: '#x', replace: vi.fn() }
    new Function('location', scripts[0] ?? '')(location)
    expect(location.replace.mock.calls).toEqual([[`${url}?ref=a#x`]])
  })

  it('본문 링크가 명함 주소를 가리킨다', () => {
    expect(attr('body a', 'href')).toEqual([url])
  })
})
