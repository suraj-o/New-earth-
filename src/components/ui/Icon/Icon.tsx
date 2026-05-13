import { type SVGProps } from 'react';

interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  svgRaw: string;
}

export function Icon({ svgRaw, className, ...props }: IconProps) {
  // We use dangerouslySetInnerHTML to inject the raw SVG string.
  // We remove the default svg class/width/height if we want to override them via the wrapper span.
  // But usually, standard Tailwind styling on the wrapper works fine if the SVG is set to currentColor and 100% width.
  return (
    <span
      className={`inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full ${className || ''}`}
      dangerouslySetInnerHTML={{ __html: svgRaw }}
      {...props}
    />
  );
}
