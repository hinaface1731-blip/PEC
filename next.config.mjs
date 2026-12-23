import { existsSync, readFileSync } from 'node:fs'

const logo = 'public/images/logo.png'
if (!existsSync(logo) || existsSync('.vercelignore') && readFileSync('.vercelignore', 'utf8').split(/\r?\n/).includes('/' + logo)) {
  throw new Error('Logo missing from deployment: ' + logo)
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  allowedDevOrigins: ['192.168.175.1'],
}

export default nextConfig
