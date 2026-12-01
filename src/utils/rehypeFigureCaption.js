/**
 * 段落里只有一张图时，改成 <figure><img><figcaption>（图注取 alt 文字）。
 * alt 为空的图不加图注。
 */
export const rehypeFigureCaption = () => tree => {
  const visit = node => {
    if (!node.children) return;
    node.children = node.children.map(child => {
      if (child.type === "element" && child.tagName === "p") {
        const kids = child.children.filter(
          k => !(k.type === "text" && !k.value.trim())
        );
        if (kids.length === 1 && kids[0].type === "element" && kids[0].tagName === "img") {
          const img = kids[0];
          const alt = String(img.properties?.alt ?? "").trim();
          return {
            type: "element",
            tagName: "figure",
            properties: {},
            children: alt
              ? [img, { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: alt }] }]
              : [img],
          };
        }
      }
      visit(child);
      return child;
    });
  };
  visit(tree);
};
