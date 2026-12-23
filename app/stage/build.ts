import { makers, type Order, type Pixels, type Shape } from "./shapes";

function read(
  width: number,
  height: number,
  paint: (ctx: CanvasRenderingContext2D) => void,
): Pixels {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  paint(ctx);
  return { data: ctx.getImageData(0, 0, width, height).data, width, height };
}

const rupee = () =>
  read(256, 256, (ctx) => {
    ctx.font = "700 190px 'Segoe UI', Roboto, 'Noto Sans', Arial, sans-serif";
    ctx.textAlign = "center";
    const m = ctx.measureText("₹");
    ctx.fillText(
      "₹",
      128 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2,
      128 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    );
  });

/**
 * Builds every shape in a worker and hands each one over as it is finished.
 * Returns a function that stops the work.
 */
export function build(
  image: HTMLImageElement,
  count: number,
  finished: (slot: number, shape: Shape) => void,
) {
  const order: Order = {
    count,
    face: read(image.naturalWidth, image.naturalHeight, (ctx) =>
      ctx.drawImage(image, 0, 0),
    ),
    rupee: rupee(),
  };
  let stopped = false,
    next = 0,
    worker: Worker | undefined;
  // Where workers are blocked, build on the page and pause between shapes.
  const here = () => {
    worker?.terminate();
    if (stopped || next >= makers.length) return;
    finished(next, makers[next](order));
    next++;
    setTimeout(here, next < 2 ? 0 : 60);
  };
  try {
    worker = new Worker(new URL("./worker.ts", import.meta.url));
    worker.onerror = here;
    worker.onmessage = ({ data }) => {
      if (stopped) return;
      finished(data.slot, data);
      next = data.slot + 1;
      if (next === makers.length) worker!.terminate();
    };
    worker.postMessage(order);
  } catch {
    here();
  }
  return () => {
    stopped = true;
    worker?.terminate();
  };
}
