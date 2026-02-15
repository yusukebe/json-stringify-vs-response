import { serve } from '@hono/node-server'

const body = { foo: 'bar' }

const app = {
  fetch: () => {
    return Response.json(body)
  }
}

serve(app)
