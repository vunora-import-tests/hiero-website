import type { Metadata } from "next";
import ContributorsGrid from "@/components/ContributorsGrid";
import SimpleContentPage from "@/components/SimpleContentPage";
import {
  getSimplePageWithDefaults,
  type SimplePageContent,
} from "../../lib/posts";
import { fetchPage, readFields, VunoraSections, type VunoraSectionMap } from "../../lib/vunora";

export const metadata: Metadata = {
  title: "Hiero Heroes",
  description: "Meet the amazing contributors who have helped build Hiero",
};

const HEROES_PAGE_DEFAULTS = {
  title: "Hiero Heroes",
  description: "Meet the amazing contributors who have helped build Hiero",
};

export default async function HeroesPage() {
  const { data: cmsPage } = await fetchPage("heroes");
  const f = readFields(cmsPage);
  const page: SimplePageContent = getSimplePageWithDefaults(
    "content/heroes/index.md",
    HEROES_PAGE_DEFAULTS,
  );

  const sections: VunoraSectionMap = {
    contributors_grid: (_f) => (
      /* vunora-anchor: simplecontentpage[0]/contributorsgrid[0] */
      <ContributorsGrid endpoint="https://hedera-issues.koyeb.app/api/v2/contributors" />
    ),
  }
  return (
    <SimpleContentPage
      title={f.page_title_1 ?? page.title}
      description={f.page_description_1 ?? page.description}
      contentMarkdown={page.contentMarkdown}>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['contributors_grid']} />
    </SimpleContentPage>
  );
}
