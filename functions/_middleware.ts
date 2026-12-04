export async function onRequest(context: any) {
  const url = new URL(context.request.url)
  if (url.hostname === 'research.zoo.ngo') {
    if (url.pathname === '/' || url.pathname === '') {
      url.pathname = '/research'
      return Response.redirect(url.toString(), 302)
    }
  }
  return context.next()
}
