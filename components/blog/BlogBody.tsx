import type { Block } from "@/lib/content/blog";

/**
 * Server component by design — no "use client", and body prose is NOT wrapped
 * in RevealOnScroll. Two reasons:
 *  1. The article text must be present and visible in raw server-rendered HTML.
 *     Most AI crawlers don't execute JS, and reveal-on-scroll ships body copy
 *     with opacity:0 in the initial HTML.
 *  2. Keyword-bearing body text at zero opacity is the pattern search engines
 *     treat as hidden text. Reveal animations stay on hero/meta furniture.
 */

/** Capturing group so String.split keeps the markers as their own segments. */
const CONFIRM_SPLIT = /(\[CONFIRM[^\]]*\])/g;
/** Separate non-global copy: .test() on a /g regex is stateful via lastIndex. */
const IS_CONFIRM = /^\[CONFIRM[^\]]*\]$/;

/** Splits body text on [CONFIRM ...] markers and renders them as a visible flag. */
function withConfirmFlags(text: string) {
  return text.split(CONFIRM_SPLIT).map((part, i) =>
    IS_CONFIRM.test(part) ? (
      <mark
        key={i}
        title="Unresolved: a human must supply this figure before publish"
        className="mx-0.5 rounded border border-ember-500/40 bg-flame-50 px-1.5 py-0.5 text-[0.9em] font-semibold text-ember-600"
      >
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function Paragraph({ text }: { text: string }) {
  return <p className="text-base leading-relaxed text-muted">{withConfirmFlags(text)}</p>;
}

export default function BlogBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                id={block.id}
                className="scroll-mt-28 pt-4 font-heading text-2xl font-semibold uppercase tracking-tight text-ink sm:text-3xl"
              >
                {block.text}
              </h2>
            );

          case "h3":
            return (
              <h3
                key={i}
                className="pt-2 font-heading text-lg font-semibold uppercase tracking-wide text-ink"
              >
                {block.text}
              </h3>
            );

          case "p":
            return <Paragraph key={i} text={block.text} />;

          case "ul":
            return (
              <ul key={i} className="space-y-3 pl-5">
                {block.items.map((item, idx) => (
                  <li key={idx} className="list-disc text-base leading-relaxed text-muted marker:text-flame-500">
                    {withConfirmFlags(item)}
                  </li>
                ))}
              </ul>
            );

          case "ol":
            return (
              <ol key={i} className="space-y-3 pl-5">
                {block.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="list-decimal text-base leading-relaxed text-muted marker:font-semibold marker:text-flame-500"
                  >
                    {withConfirmFlags(item)}
                  </li>
                ))}
              </ol>
            );

          case "callout":
            return (
              <aside
                key={i}
                className="rounded-2xl border border-border bg-surface-alt p-6"
              >
                <p className="font-heading text-sm font-semibold uppercase tracking-wide text-ink">
                  {block.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {withConfirmFlags(block.text)}
                </p>
              </aside>
            );

          case "table":
            return (
              <div key={i} className="overflow-hidden rounded-lg border border-border">
                {/*
                  One copy of the content in the DOM. On mobile the table
                  restacks to label/value rows via CSS (data-label + ::before)
                  rather than rendering a duplicate card layout or forcing a
                  horizontal scroll.
                */}
                <table className="w-full table-fixed text-left text-sm">
                  <caption className="sr-only">{block.caption}</caption>
                  <thead className="hidden md:table-header-group">
                    <tr className="bg-ink text-white">
                      {block.headers.map((header) => (
                        <th key={header} className="px-4 py-3 font-medium uppercase tracking-wide">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="block md:table-row-group">
                    {block.rows.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className={`block border-b border-border last:border-b-0 md:table-row md:border-b-0 ${
                          rowIdx % 2 === 0 ? "bg-surface" : "bg-surface-alt"
                        }`}
                      >
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            data-label={block.headers[cellIdx]}
                            className={`block px-4 py-2.5 before:mb-1 before:block before:font-medium before:uppercase before:tracking-wide before:text-ink before:content-[attr(data-label)] md:table-cell md:before:hidden ${
                              cellIdx === 0 ? "pt-4 font-semibold text-ink md:pt-2.5" : "text-muted"
                            } ${cellIdx === row.length - 1 ? "pb-4 md:pb-2.5" : ""}`}
                          >
                            {withConfirmFlags(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
