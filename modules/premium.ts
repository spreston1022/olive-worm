export default async function (request, context) {
  if (!request.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const plan = request.user.data?.plan;

  if (plan !== "premium") {
    return new Response("Upgrade required", { status: 403 });
  }

  return request;
}