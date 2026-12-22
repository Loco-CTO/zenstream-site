import { repos, server, web } from "./releases";
import type { Messages } from "../i18n/en";
export const products = {
  android: ["Android", repos.android, "androidDesc"],
  desktop: ["desktopTitle", repos.desktop, "desktopDesc"],
  web: ["webTitle", web, "webDesc"],
  installer: ["installerTitle", server, "installerDesc"],
  portable: ["portableTitle", server, "portableDesc"],
  docker: ["Docker Compose", server, "dockerDesc"],
} as const satisfies Record<
  string,
  readonly [
    keyof Messages | "Android" | "Docker Compose",
    string,
    keyof Messages,
  ]
>;
export function productPaths() {
  return Object.keys(products).map((product) => ({
    params: { product },
    props: {},
  }));
}
