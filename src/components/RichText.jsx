/** Plain text as paragraphs; lines starting with "- " become a bullet list. */
export default function RichText({ text, paraClass, listClass }) {
  const blocks = [];
  for (const line of String(text || '').split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith('- ')) {
      const last = blocks[blocks.length - 1];
      if (last?.type === 'list') last.items.push(t.slice(2));
      else blocks.push({ type: 'list', items: [t.slice(2)] });
    } else {
      blocks.push({ type: 'para', text: t });
    }
  }
  return blocks.map((b, i) =>
    b.type === 'list' ? (
      <ul key={i} className={listClass}>
        {b.items.map((item, j) => (
          <li key={j}>{item}</li>
        ))}
      </ul>
    ) : (
      <p key={i} className={paraClass}>
        {b.text}
      </p>
    ),
  );
}
