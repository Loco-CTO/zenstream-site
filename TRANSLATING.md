# Translation components

Use separate Hosted Weblate components for UI resources and Markdown guides. Pair src/content/guides/en/*.md with the matching Japanese filenames under ja. Preserve front matter, stable guide links, code blocks and placeholders. Update sourceHash only after reviewing the corresponding English revision. Keep generated release data outside translation projects.

The Web client uses locale/en.yaml and locale/ja.yaml. Android uses Android string resources. Review plurals and formatting placeholders per platform. Run npm run check:locales, npm run check:translations and npm run build for this site. Hosting approval is separate from these local checks.
