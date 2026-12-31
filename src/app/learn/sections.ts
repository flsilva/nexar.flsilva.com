import { Children, isValidElement } from "react";
import type { ReactElement, ReactNode } from "react";

export interface Section {
  id: string;
  number: string;
  label: ReactNode;
  children: Section[];
}

type Props = { id?: string; children?: ReactNode };

const TOC_ID = "table-of-contents";

/*
 * Splits a rendered MDX document into its body and a list of sections, read from
 * its headings. The document's own table of contents (the heading with the id
 * above and the list that follows) is left out of the body, because the page
 * shows the sections as its navigation instead.
 */
export function splitDocument(
  document: ReactElement<Props>,
  headings: { section: unknown; subsection: unknown }
) {
  const body: ReactNode[] = [];
  const sections: Section[] = [];
  let skipList = false;

  for (const node of Children.toArray(document.props.children)) {
    if (!isValidElement<Props>(node)) {
      body.push(node);
      continue;
    }

    const { id, children } = node.props;

    if (id === TOC_ID) {
      skipList = true;
      continue;
    }

    if (skipList && node.type === "ul") {
      skipList = false;
      continue;
    }

    if (id && node.type === headings.section) {
      sections.push({
        id,
        number: `${sections.length + 1}`,
        label: headingLabel(children),
        children: [],
      });
    } else if (id && node.type === headings.subsection) {
      const parent = sections.at(-1);
      parent?.children.push({
        id,
        number: `${parent.number}.${parent.children.length + 1}`,
        label: headingLabel(children),
        children: [],
      });
    }

    body.push(node);
  }

  return { body, sections };
}

/* A heading's content without the anchor that rehype-autolink-headings adds. */
const headingLabel = (children: ReactNode) =>
  Children.toArray(children).filter(
    (child) => !(isValidElement(child) && child.type === "a")
  );
