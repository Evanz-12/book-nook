// Open Library work descriptions are often lightly Markdown-formatted
// (links to related works, bullet lists, emphasis). Strips that down to
// plain, readable text for display in a plain <Text> component.
export const stripMarkdown = (text: string): string => {
  return (
    text
      // Markdown links [label](url) -> label
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
      // Bare URLs
      .replace(/https?:\/\/\S+/g, '')
      // Any remaining bracket notation, e.g. leftover [text] or [1]
      .replace(/\[([^\]]*)\]/g, '$1')
      // Bold/italic emphasis: **text**, __text__, *text*, _text_
      .replace(/(\*\*|__)(.*?)\1/g, '$2')
      .replace(/(\*|_)(.*?)\1/g, '$2')
      // Inline code spans
      .replace(/`([^`]+)`/g, '$1')
      // Markdown headings ("# ", "## ", etc.) at the start of a line
      .replace(/^#{1,6}\s+/gm, '')
      // List-item dashes/bullets at the start of a line ("- ", "* ")
      .replace(/^[ \t]*[-*]\s+/gm, '')
      // Collapse leftover blank lines/extra whitespace left by the above
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  );
};
