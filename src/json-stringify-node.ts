import { serve } from '@hono/node-server'

const body = { foo: 'bar' }

const app = {
  fetch: () => {
    return new Response(JSON.stringify(body), {
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }
}

serve(app)
