import { Children, isValidElement, type ReactNode } from "react";

export interface Heading {
  id: string;
  label: string;
  depth: 1 | 2;
}

type AnyProps = {
  id?: string;
  className?: string;
  children?: ReactNode;
  codeConfig?: unknown;
};

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }
      return isValidElement<AnyProps>(child) ? textOf(child.props.children) : "";
    })
    .join("");
}

/**
 * Splits rendered MDX into its body and an outline made from its headings, so
 * the navigation can never drift from the document. The table of contents the
 * document starts with (its first heading and list) is left out of the body,
 * because the page shows the outline in its place.
 */
export function readDocument(
  document: ReactNode,
  sections: { main: unknown; sub: unknown; list: unknown },
) {
  const root = isValidElement<AnyProps>(document)
    ? document.props.children
    : document;
  const nodes = Children.toArray(root);
  const isType = (type: unknown) => (node: ReactNode) =>
    isValidElement(node) && node.type === type;

  const contents = nodes.findIndex(isType(sections.main));
  const list = nodes.findIndex(isType(sections.list));
  const body = nodes.filter((_, i) => i !== contents && i !== list);

  const headings = body.flatMap((node): Heading[] => {
    if (!isValidElement<AnyProps>(node) || !node.props.id) return [];
    if (node.type !== sections.main && node.type !== sections.sub) return [];
    return [
      {
        id: node.props.id,
        label: textOf(node.props.children).trim(),
        depth: node.type === sections.main ? 1 : 2,
      },
    ];
  });

  const contentsNode = nodes[contents];
  return {
    body,
    headings,
    contentsId: isValidElement<AnyProps>(contentsNode)
      ? contentsNode.props.id
      : undefined,
  };
}
