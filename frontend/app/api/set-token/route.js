export async function POST(req) {
  const { token } = await req.json();

  return new Response(JSON.stringify({ message: "Token Set" }), {
    status: 200,
    headers: {
      "Set-Cookie": `auth_token=${token}; HttpOnly; Path=/; SameSite=Lax`,
      "Content-Type": "application/json",
    },
  });
}
