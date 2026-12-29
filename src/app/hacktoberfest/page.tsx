import type { Metadata } from "next";
import IssueList from "@/components/IssueList";
import SimpleContentPage from "@/components/SimpleContentPage";
import {
  getSimplePageWithDefaults,
  type SimplePageContent,
} from "../../lib/posts";
import { fetchPage, readFields, VunoraSections, type VunoraSectionMap } from "../../lib/vunora";

export const metadata: Metadata = {
  title: "Hacktoberfest 2024",
  description: "Contribute to Hiero by working on a good first issue",
};

const HACKTOBERFEST_PAGE_DEFAULTS = {
  title: "Hacktoberfest 2024",
  description: "Contribute to Hiero by working on a good first issue",
};

export default async function HacktoberfestPage() {
  const { data: cmsPage } = await fetchPage("hacktoberfest");
  const f = readFields(cmsPage);
  const page: SimplePageContent = getSimplePageWithDefaults(
    "content/hacktoberfest/index.md",
    HACKTOBERFEST_PAGE_DEFAULTS,
  );

  const sections: VunoraSectionMap = {
    issue_list: (_f) => (
      /* vunora-anchor: simplecontentpage[0]/issuelist[0] */
      <IssueList endpoint="https://hedera-issues.koyeb.app/api/hacktoberfest-issues" />
    ),
  }
  return (
    <SimpleContentPage
      title={f.page_title_1 ?? page.title}
      description={f.page_description_1 ?? page.description}
      contentMarkdown={f.page_content_markdown_1 ?? page.contentMarkdown}>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['issue_list']} />
    </SimpleContentPage>
  );
}
