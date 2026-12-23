// @vitest-environment node
import { readFileSync } from 'node:fs'
import jsQR from 'jsqr'
// @ts-expect-error pngjs 는 타입 선언이 없다
import { PNG } from 'pngjs'
import QRCode from 'qrcode'
import { describe, expect, it } from 'vitest'
import { profile } from '../src/data/profile'

// 인쇄 스크립트는 import 하면 바로 실행되므로, PRINT.qr.ec 값은 원문에서 읽는다.
const source = readFileSync('design/print/gen-print.mjs', 'utf8')
const ec = source.match(/qr: \{[^}]*ec: '([LMQH])'/)?.[1] as 'L' | 'M' | 'Q' | 'H' | undefined

describe('인쇄용 QR', () => {
  it('읽으면 새 명함 주소가 나온다', async () => {
    expect(ec).toBeDefined()
    const buffer = await QRCode.toBuffer(profile.siteUrl, { errorCorrectionLevel: ec, margin: 4, scale: 8 })
    const png = PNG.sync.read(buffer)
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height)
    expect(decoded?.data).toBe('https://corelink-site.vercel.app/card/')
  })
})
