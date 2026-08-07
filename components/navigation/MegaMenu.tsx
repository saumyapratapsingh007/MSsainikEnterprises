import type { ReactNode } from "react";
import { Card, Grid } from "@/components/ui";

export function MegaMenu({ children }: { children?: ReactNode }) {
  return (
    <Card variant="glass" className="p-6">
      <Grid className="lg:grid-cols-4">{children}</Grid>
    </Card>
  );
}
