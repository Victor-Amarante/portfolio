import type { MouseEvent } from "react";

export function closeOnBackdrop({
  target,
  currentTarget: dialog,
  clientX: x,
  clientY: y,
}: MouseEvent<HTMLDialogElement>) {
  if (target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (x < box.left || x > box.right || y < box.top || y > box.bottom)
    dialog.close();
}
