import { useEffect, useMemo, useRef, useState } from "react";

function mmToPx(mm) {
  // conversão robusta usando CSS pixels reais:
  const div = document.createElement("div");
  div.style.width = `${mm}mm`;
  div.style.position = "absolute";
  div.style.visibility = "hidden";
  document.body.appendChild(div);
  const px = div.getBoundingClientRect().width;
  div.remove();
  return px;
}

export function usePaginator({ blocks, pagePaddingMm = { top: 14, right: 12, bottom: 12, left: 12 } }) {
  const measureRef = useRef(null);
  const [pages, setPages] = useState([]);

  // calcula a área útil em px (altura total A4 - padding top/bottom)
  const pageHeights = useMemo(() => {
    const pageHeightPx = mmToPx(297);
    const padTopPx = mmToPx(pagePaddingMm.top);
    const padBottomPx = mmToPx(pagePaddingMm.bottom);
    const usableHeightPx = pageHeightPx - padTopPx - padBottomPx;
    return { pageHeightPx, usableHeightPx };
  }, [pagePaddingMm.top, pagePaddingMm.bottom]);

  useEffect(() => {
    if (!measureRef.current) return;

    // mede todos os blocos renderizados no container invisível
    const nodes = Array.from(measureRef.current.children);
    const heights = nodes.map((n) => Math.ceil(n.getBoundingClientRect().height));

    // empacota em páginas
    const newPages = [];
    let current = [];
    let acc = 0;

    blocks.forEach((block, i) => {
      const h = heights[i] ?? 0;

      // se um bloco sozinho é maior que a área útil, ele vai sozinho (vai cortar no print)
      // (melhor do que loop infinito)
      if (acc + h > pageHeights.usableHeightPx && current.length) {
        newPages.push(current);
        current = [];
        acc = 0;
      }

      current.push(block);
      acc += h;
    });

    if (current.length) newPages.push(current);

    setPages(newPages);
    // reprocessa se fonte carregar depois (muda alturas)
    // (pequeno debounce)
  }, [blocks, pageHeights.usableHeightPx]);

  return { pages, measureRef };
}