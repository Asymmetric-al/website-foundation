"use client";

import * as NavigationMenuPrimitive from "@ui-sdk/react/navigation-menu";
import { cn } from "cn";
import { ChevronDownIcon } from "lucide-react";
import * as React from "react";

// UI SDK renders every content into one viewport, which moves to the open
// trigger and takes the content's size.
const NavigationMenuPositioner = ({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: React.ComponentProps<
  typeof NavigationMenuPrimitive.NavigationMenuViewport
>) => (
  <NavigationMenuPrimitive.NavigationMenuViewport
    side={side}
    sideOffset={sideOffset}
    align={align}
    alignOffset={alignOffset}
    className={cn("menu-popup", className)}
    {...props}
  />
);

const NavigationMenu = ({
  align = "start",
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenu>,
  "children"
> & {
  children?: React.ReactNode;
} & Pick<
    React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuViewport>,
    "align"
  >) => (
  <NavigationMenuPrimitive.NavigationMenu
    className={cn(
      "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
      className
    )}
    {...props}
  >
    {children}
    <NavigationMenuPositioner align={align} />
  </NavigationMenuPrimitive.NavigationMenu>
);

const NavigationMenuList = ({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuList>) => (
  <NavigationMenuPrimitive.NavigationMenuList
    className={cn(
      "group flex flex-1 list-none items-center justify-center gap-0",
      className
    )}
    {...props}
  />
);

const NavigationMenuItem = ({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuItem>) => (
  <NavigationMenuPrimitive.NavigationMenuItem
    className={cn("relative", className)}
    {...props}
  />
);

const NavigationMenuTrigger = ({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuTrigger>,
  "children"
> & {
  children?: React.ReactNode;
}) => (
  <NavigationMenuPrimitive.NavigationMenuTrigger
    className={cn("group/navigation-menu-trigger", className)}
    {...props}
  >
    {children}{" "}
    <ChevronDownIcon
      className="size-4 transition-transform"
      aria-hidden="true"
    />
  </NavigationMenuPrimitive.NavigationMenuTrigger>
);

const NavigationMenuContent = ({
  className,
  ...props
}: React.ComponentProps<
  typeof NavigationMenuPrimitive.NavigationMenuContent
>) => (
  <NavigationMenuPrimitive.NavigationMenuContent
    className={cn("nav-panel", className)}
    {...props}
  />
);

const NavigationMenuLink = ({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuLink>) => (
  <NavigationMenuPrimitive.NavigationMenuLink
    className={cn("transition-colors", className)}
    {...props}
  />
);

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuPositioner,
};
