import data from "../data/releases.json";
import { releaseCatalog } from "../scripts/releases";
export function GET() {
  return Response.json(releaseCatalog(data));
}
