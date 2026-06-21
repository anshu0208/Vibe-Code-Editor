"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StarIcon, StarOffIcon } from "lucide-react";
import React, { forwardRef, useState } from "react";
import { toast } from "sonner";
import { toggleStarMarked } from "../actions";

interface MarkedToggleButtonProps
  extends React.ComponentPropsWithoutRef<typeof Button> {
  markedForRevision: boolean;
  id: string;
}

export const MarkedToggleButton = forwardRef<
  HTMLButtonElement,
  MarkedToggleButtonProps
>(
  (
    {
      markedForRevision,
      id,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const router = useRouter();

    const [isMarked, setIsMarked] = useState(markedForRevision);
    const [isLoading, setIsLoading] = useState(false);

    const handleToggle = async (
      e: React.MouseEvent<HTMLButtonElement>
    ) => {
      e.preventDefault();
      e.stopPropagation();

      if (isLoading) return;

      setIsLoading(true);

      const previousState = isMarked;
      const nextState = !isMarked;

      setIsMarked(nextState);

      try {
        const res = await toggleStarMarked(id, nextState);

        if (!res.success) {
          setIsMarked(previousState);

          toast.error(
            typeof res.error === "string"
              ? res.error
              : "Failed to update favorite"
          );

          return;
        }

        toast.success(
          nextState
            ? "Added to Favorites successfully"
            : "Removed from Favorites successfully"
        );

        router.refresh();
      } catch (error) {
        setIsMarked(previousState);

        console.error(error);

        toast.error("Failed to update favorite");
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <Button
        ref={ref}
        variant="ghost"
        onClick={handleToggle}
        disabled={isLoading}
        className={`w-full justify-start px-2 py-1.5 text-sm ${className ?? ""}`}
        {...props}
      >
        {isMarked ? (
          <StarIcon className="mr-2 h-4 w-4 text-red-500" />
        ) : (
          <StarOffIcon className="mr-2 h-4 w-4 text-gray-500" />
        )}

        {children ?? (
          isMarked
            ? "Remove Favorite"
            : "Add to Favorite"
        )}
      </Button>
    );
  }
);

MarkedToggleButton.displayName = "MarkedToggleButton";