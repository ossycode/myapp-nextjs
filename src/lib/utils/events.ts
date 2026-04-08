import * as React from "react";

export function stopPropagation(e: React.MouseEvent | React.KeyboardEvent) {
  e.stopPropagation();
}
