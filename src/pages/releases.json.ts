import manifest from "../data/releases.json";

export function GET() {
  return Response.json(manifest);
}
