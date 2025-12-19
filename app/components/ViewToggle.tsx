import { Button } from "@/components/ui/button";

type Props = {
  view: "table" | "grid";
  onChange: (v: "table" | "grid") => void;
};

export default function ViewToggle({ view, onChange }: Props) {
  return (
    <div className="my-4 inline-flex rounded-lg border bg-muted p-1">
      <Button
        variant={view === "table" ? "default" : "ghost"}
        size="sm"
        onClick={() => onChange("table")}
      >
        Table View
      </Button>

      <Button
        variant={view === "grid" ? "default" : "ghost"}
        size="sm"
        onClick={() => onChange("grid")}
      >
        Card View
      </Button>
    </div>
  );
}
