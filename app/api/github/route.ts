import { getGithubPortfolioData } from "@/services/github";

export const revalidate = 3600;

export async function GET(request: Request) {
  const requestedWeeks = Number(new URL(request.url).searchParams.get("weeks"));
  const weeks = Number.isInteger(requestedWeeks) && requestedWeeks > 0 && requestedWeeks <= 52 ? requestedWeeks : 9;
  try { return Response.json(await getGithubPortfolioData(weeks)); }
  catch { return Response.json({ message: "GitHub data is temporarily unavailable." }, { status: 503 }); }
}
