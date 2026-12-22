import { siteIndex } from "../../scripts/site-index";
export async function GET() {
  return Response.json(await siteIndex("ja"));
}
