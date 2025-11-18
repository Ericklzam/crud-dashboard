declare module "react-grid-layout" {
  import * as React from "react";

  export interface Layout {
    i: string;
    x: number;
    y: number;
    w: number;
    h: number;
    minW?: number;
    maxW?: number;
    minH?: number;
    maxH?: number;
    static?: boolean;
  }

  export interface ReactGridLayoutProps {
    className?: string;
    style?: React.CSSProperties;
    width?: number;
    autoSize?: boolean;
    cols?: number;
    rowHeight?: number;
    maxRows?: number;
    margin?: [number, number];
    containerPadding?: [number, number];
    isDraggable?: boolean;
    isResizable?: boolean;
    layout?: Layout[];
    draggableHandle?: string;
    draggableCancel?: string;
    onLayoutChange?: (
      currentLayout: Layout[],
      allLayouts: Layout[]
    ) => void;
    children?: React.ReactNode;
  }

  export default class ReactGridLayout extends React.Component<
    ReactGridLayoutProps
  > {}
}
