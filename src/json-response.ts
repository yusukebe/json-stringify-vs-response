const body = { foo: 'bar' }

export default {
  fetch: () => {
    return Response.json(body)
  }
}
