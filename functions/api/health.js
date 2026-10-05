export async function onRequestGet({ env }) {
  let dbStatus = "not tested";

  try {
    await env.DB.prepare("SELECT 1").first();
    dbStatus = "connected";
  } catch (error) {
    dbStatus = "error";
  }

  return Response.json({
    success: true,
    service: "Dharatatva API",
    database: dbStatus
  });
}
