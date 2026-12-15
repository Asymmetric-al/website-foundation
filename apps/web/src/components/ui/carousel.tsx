"use client";

import * as CarouselPrimitive from "@ui-sdk/react/carousel";
import { cn } from "cn";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";

import { Button } from "@/components/ui/button";

const { CarouselIndicator, CarouselIndicatorGroup } = CarouselPrimitive;

const Carousel = ({
  orientation = "horizontal",
  align = "start",
  className,
  ...props
}: React.ComponentProps<typeof CarouselPrimitive.Carousel>) => {
  const t = useTranslations();

  const roleDescription = t.has("Common.carouselRoleDescription")
    ? t("Common.carouselRoleDescription")
    : undefined;

  return (
    <CarouselPrimitive.Carousel
      aria-roledescription={roleDescription}
      orientation={orientation}
      align={align}
      className={cn("group/carousel relative", className)}
      {...props}
    />
  );
};

const CarouselContent = ({
  className,
  ...props
}: React.ComponentProps<typeof CarouselPrimitive.CarouselContent>) => (
  <CarouselPrimitive.CarouselViewport className="hero-viewport" tabIndex={0}>
    <CarouselPrimitive.CarouselContent
      className={cn("flex", className)}
      {...props}
    />
  </CarouselPrimitive.CarouselViewport>
);

const CarouselItem = ({
  className,
  ...props
}: React.ComponentProps<typeof CarouselPrimitive.CarouselItem>) => {
  const t = useTranslations();

  const roleDescription = t.has("Common.slideRoleDescription")
    ? t("Common.slideRoleDescription")
    : undefined;

  return (
    <CarouselPrimitive.CarouselItem
      aria-roledescription={roleDescription}
      className={cn("min-w-0 shrink-0 grow-0 basis-full", className)}
      {...props}
    />
  );
};

const CarouselPrevious = ({
  className,
  variant = "ghost",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof CarouselPrimitive.CarouselPrevious> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) => {
  const t = useTranslations();

  const label = t.has("Common.previousSlide")
    ? t("Common.previousSlide")
    : "Previous slide";

  return (
    <CarouselPrimitive.CarouselPrevious
      render={<Button variant={variant} size={size} />}
      className={cn("touch-manipulation rounded-full", className)}
      {...props}
    >
      <ArrowLeft aria-hidden="true" data-mirror="" />
      <span className="sr-only">{label}</span>
    </CarouselPrimitive.CarouselPrevious>
  );
};

const CarouselNext = ({
  className,
  variant = "ghost",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof CarouselPrimitive.CarouselNext> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) => {
  const t = useTranslations();

  const label = t.has("Common.nextSlide")
    ? t("Common.nextSlide")
    : "Next slide";

  return (
    <CarouselPrimitive.CarouselNext
      render={<Button variant={variant} size={size} />}
      className={cn("touch-manipulation rounded-full", className)}
      {...props}
    >
      <ArrowRight aria-hidden="true" data-mirror="" />
      <span className="sr-only">{label}</span>
    </CarouselPrimitive.CarouselNext>
  );
};

export {
  Carousel,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
};
