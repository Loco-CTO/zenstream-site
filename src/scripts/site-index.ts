import { messages, localPath } from "../i18n";
import { groupLabel } from "../i18n";
import { guideIndex } from "./guide-paths";
export async function siteIndex(lang = "en") {
  const t = messages(lang);
  const links = [
    ["/", "ZenStream", t.home, t.searchHome],
    ["/#tour", t.tourLabel, t.home, t.searchTour],
    ["/#apps", t.apps, t.home, t.searchApps],
    ["/#setup", t.setup, t.home, t.searchSetup],
    ["/#faq", t.faq, t.home, t.searchFAQ],
    ["/#source", t.code, t.home, t.searchSource],
    ["/download", t.downloads, t.downloads, t.searchDownloads],
    ["/download/android", "Android", t.downloads, t.searchAndroid],
    ["/download/web", t.webTitle, t.downloads, t.searchWeb],
    ["/download/desktop", t.desktopTitle, t.downloads, t.searchDesktop],
    ["/download/installer", t.installerTitle, t.downloads, t.searchInstaller],
    ["/download/portable", t.portableTitle, t.downloads, t.searchPortable],
    ["/download/docker", "Docker Compose", t.downloads, t.searchDocker],
    ["/download/archive", t.previous, t.downloads, t.searchArchive],
  ] as const;

  const guides = await guideIndex(lang);
  const items = links.map(([url, title, group, summary]) => ({
    url: localPath(url, lang),
    title,
    group: String(group),
    summary,
    text: "",
  }));
  const sections = guides.flatMap((guide) => {
    const { title, description } = guide;
    const overview = guide.id === "overview";
    const group = overview ? t.docs : groupLabel(guide.group, lang);
    const url = localPath(overview ? "/docs" : "/docs/" + guide.id, lang);
    return [
      {
        url,
        title,
        summary: description,
        group,
        text: [title, description, guide.intro, overview ? t.searchDocs : ""]
          .join(" ")
          .toLowerCase(),
      },
      ...guide.sections.map(([slug, heading, body]) => ({
        url: url + "#" + slug,
        title: heading!,
        group,
        summary: title,
        text: [title, body].join(" ").toLowerCase(),
      })),
    ];
  });
  return [...items, ...sections];
}
