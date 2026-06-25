import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const iconButtonVariants = cva(
  'inline-flex items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'text-foreground hover:text-accent drop-shadow-neon-accent',
        primary: 'text-primary-foreground bg-primary hover:bg-primary/90 drop-shadow-neon-primary',
        ghost: 'hover:bg-accent/20 hover:text-accent drop-shadow-neon-accent',
      },
      size: {
        default: 'h-10 w-10 p-2',
        sm: 'h-8 w-8 p-1.5',
        lg: 'h-12 w-12 p-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  asChild?: boolean;
  tooltip?: string;
  icon: React.ElementType; // Lucide icon component
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, asChild = false, tooltip, icon: Icon, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const buttonElement = (
      <Comp
        className={cn(iconButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        <Icon className="h-full w-full" />
        <span className="sr-only">{tooltip || 'icon button'}</span>
      </Comp>
    );

    if (tooltip) {
      return (
        <TooltipProvider>
          <Tooltip delayDuration={100}>
            <TooltipTrigger asChild>{buttonElement}</TooltipTrigger>
            <TooltipContent side="top" className="bg-popover text-popover-foreground">
              <p>{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return buttonElement;
  }
);
IconButton.displayName = 'IconButton';

export { IconButton, iconButtonVariants };
