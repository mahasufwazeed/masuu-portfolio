import { makers, type Order } from "./shapes";

// Placing 165,000 points takes long enough to drop frames, so it happens here.
const scope = self as unknown as {
  onmessage: (e: MessageEvent<Order>) => void;
  postMessage(message: unknown, transfer: Transferable[]): void;
};
scope.onmessage = ({ data }) =>
  makers.forEach((make, slot) => {
    const { pos, tone } = make(data);
    scope.postMessage({ slot, pos, tone }, [pos.buffer, tone.buffer]);
  });
