import { Button } from "@/components/ui/button";

type Props = {
  current: number;
  total: number;
  pageSize: number;
  onChange: (page: number) => void;
};

export default function Pagination({
  current,
  total,
  pageSize,
  onChange,
}: Props) {
  const totalPages = Math.ceil(total / pageSize);

  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex justify-center items-center gap-2">
      {Array.from({ length: totalPages }).map((_, i) => {
        const page = i + 1;
        const isActive = current === page;

        return (
          <Button
            key={page}
            onClick={() => onChange(page)}
            variant={isActive ? "default" : "outline"}
            size="sm"
            aria-current={isActive ? "page" : undefined}
            className={isActive ? "" : "text-gray-700"}
          >
            {page}
          </Button>
        );
      })}
    </div>
  );
}
