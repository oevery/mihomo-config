import { defineRuleset } from '../src/index.ts'
import { meta } from './upstreams.ts'

export const proxy = defineRuleset('proxy', {
  policy: '代理',
  sources: [
    meta('gfw'),
    meta('rust'),
    meta('python'),
    meta('nixos'),
    meta('nodejs'),
    meta('homebrew'),
  ],
  add: {
    domain: [
      '+.alpinelinux.org',
      '+.aproplus.top',
      '+.debian.org',
      '+.fc2club.top',
      '+.fc2hub.com',
      '+.freejavbt.com',
      '+.grafana.com',
      '+.ip.sb',
      '+.jdx.dev',
      '+.jellyfin.org',
      '+.openmediavault.org',
      '+.tinymediamanager.org',
      '+.tmdb.org',
    ],
  },
})
