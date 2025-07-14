'use client';

import { renderSlots } from '../utils/render-slots';

interface ContentRendererProps {
  componentKey: string;
  schema: any;
  ComponentToRender: React.ComponentType<any>;
  mergedProps: any;
}

export const ContentRenderer: React.FC<ContentRendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const { 'x-content': content, 'x-slots': slots } = schema;

  const renderedSlots = slots ? renderSlots(slots) : {};
  const children = (
    <>
      {renderedSlots?.startAdornment && (
        <span style={{ marginRight: 8, display: 'inline-flex' }}>
          {renderedSlots.startAdornment}
        </span>
      )}
      {content}
      {renderedSlots?.endAdornment && (
        <span style={{ marginLeft: 8, display: 'inline-flex' }}>{renderedSlots.endAdornment}</span>
      )}
    </>
  );

  return (
    <ComponentToRender key={componentKey} {...mergedProps}>
      {children}
    </ComponentToRender>
  );
};
