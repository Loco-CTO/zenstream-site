import { validateManifest } from "../scripts/releases";
import manifest from "../data/releases.json";

export function GET() {
  return Response.json(validateManifest(manifest));
}
