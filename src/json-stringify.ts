const body = { foo: 'bar' }

export default {
  fetch: () => {
    return new Response(JSON.stringify(body), {
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }
}
