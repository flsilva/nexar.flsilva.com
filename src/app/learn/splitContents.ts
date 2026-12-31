import { Children, isValidElement, type ReactNode } from "react";

/**
 * Takes the table of contents (its heading and the list that follows) out of
 * the rendered MDX, so that the page can place it as navigation.
 */
export const splitContents = (nodes: ReactNode) => {
  const all = Children.toArray(nodes);
  const isList = (node: ReactNode) => isValidElement(node) && node.type === "ul";
  const start = all.findIndex(
    (node) =>
      isValidElement<{ id?: string }>(node) &&
      node.props.id === "table-of-contents"
  );
  const end = all.findIndex((node, i) => i > start && isList(node));

  if (start === -1 || end === -1) return { contents: null, body: all };

  return {
    contents: all.slice(start, end + 1),
    body: [...all.slice(0, start), ...all.slice(end + 1)],
  };
};
