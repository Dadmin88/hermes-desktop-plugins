import { host, PALETTE_AREA } from '@hermes/plugin-sdk'

export default {
  id: 'plugin-diagnostics',
  name: 'Plugin Diagnostics',
  description: 'Live plugin-loader health, errors, duplicates, contribution inventory, and bounded recovery actions.',
  defaultEnabled: true,
  register(ctx) {
    ctx.register({
      id: 'open',
      area: PALETTE_AREA,
      data: {
        id: 'plugin-diagnostics.open',
        label: 'Plugin Diagnostics',
        keywords: ['plugins', 'diagnostics', 'health', 'errors', 'duplicates', 'reload'],
        run: () => host.navigate('/plugin-diagnostics')
      }
    })
  }
}
