import { links } from "../components/business";
import { services, forwarding } from "../components/Services";
import { origin } from "./seo";

export const dynamic = "force-static";

export default function sitemap() {
  const paths = [
    ...Object.keys(links),
    "/get-a-quote",
    ...[forwarding, ...services].map(({ slug }) => "/services/" + slug),
  ];
  return paths.map((path) => ({ url: origin + path }));
}
