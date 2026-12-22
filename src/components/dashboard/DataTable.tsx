import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { getStoredUser } from "@/lib/auth";

interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  hidden?: boolean;
  onlyAdmin?: boolean;
  accessor?: (row: TableData) => unknown;
}

interface TableData {
  [key: string]: any;
}

type SortConfig = {
  key: string;
  direction: "asc" | "desc";
};

type ServerPaginationConfig = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

interface DataTableProps {
  title: string;
  totalPend?: boolean;
  description?: string;
  emptyMessage?: string;
  columns: TableColumn[];
  data: TableData[];
  searchable?: boolean;
  className?: string;
  pageSizeOptions?: number[];
  defaultPageSize?: number;
  getRowClassName?: (row: TableData) => string;
  actionsLabel?: string;
  renderRowActions?: (row: TableData) => ReactNode;
  amountBold?: boolean;
  isLoading?: boolean;
  serverPagination?: ServerPaginationConfig;
  pagination?: boolean;
  defaultSort?: SortConfig | null;
}

function stringifyTableValue(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean" ||
    typeof value === "bigint"
  ) {
    return String(value);
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (Array.isArray(value)) {
    return value.map((item) => stringifyTableValue(item)).filter(Boolean).join(", ");
  }

  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .map(([nestedKey, nestedValue]) => {
        const serializedValue = stringifyTableValue(nestedValue);

        return serializedValue ? `${nestedKey}: ${serializedValue}` : "";
      })
      .filter(Boolean);

    if (entries.length > 0) {
      return entries.join(", ");
    }

    return JSON.stringify(value);
  }

  return String(value);
}

function getTextColorClassByName(value: string) {
  const palette = [
    "text-emerald-700 bg-emerald-100 dark:text-emerald-200 dark:bg-emerald-900/40",
    "text-sky-700 bg-sky-100 dark:text-sky-200 dark:bg-sky-900/40",
    "text-amber-700 bg-amber-100 dark:text-amber-200 dark:bg-amber-900/40",
    "text-fuchsia-700 bg-fuchsia-100 dark:text-fuchsia-200 dark:bg-fuchsia-900/40",
    "text-indigo-700 bg-indigo-100 dark:text-indigo-200 dark:bg-indigo-900/40",
    "text-rose-700 bg-rose-100 dark:text-rose-200 dark:bg-rose-900/40",
  ];

  const normalized = value.trim().toLowerCase();
  if (!normalized || normalized === "غير محدد") {
    return "text-muted-foreground bg-muted";
  }

  let hash = 0;
  for (let index = 0; index < normalized.length; index += 1) {
    hash = (hash * 31 + normalized.charCodeAt(index)) >>> 0;
  }

  return palette[hash % palette.length];
}

export function DataTable({
  title,
  totalPend,
  description,
  emptyMessage = "No data found.",
  columns,
  data,
  searchable = true,
  className,
  pageSizeOptions = [5, 10, 20],
  defaultPageSize = 10,
  getRowClassName,
  actionsLabel = "Actions",
  renderRowActions,
  amountBold = false,
  isLoading = false,
  serverPagination,
  pagination = true,
  defaultSort = null,
}: DataTableProps) {
  const daherUser = getStoredUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(
    defaultSort,
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const isPaginationEnabled = Boolean(serverPagination) || pagination;
  const activePage = serverPagination?.page ?? currentPage;
  const activePageSize = serverPagination?.pageSize ?? pageSize;

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  useEffect(() => {
    setSortConfig(defaultSort);
    setCurrentPage(1);
  }, [defaultSort?.direction, defaultSort?.key]);

  const visibleColumns = useMemo(
    () =>
      columns.filter(
        (column) =>
          !column.hidden &&
          !(column.onlyAdmin && daherUser?.role !== "admin"),
      ),
    [columns, daherUser?.role],
  );

  const filteredData = useMemo(
    () =>
      data.filter((item) =>
        normalizedSearchTerm === ""
          ? true
          : Object.values(item).some((value) =>
              stringifyTableValue(value)
                .toLowerCase()
                .includes(normalizedSearchTerm),
            ),
      ),
    [data, normalizedSearchTerm],
  );

  const sortedData = useMemo(() => {
    if (!sortConfig) {
      return filteredData;
    }

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  const totalRows = serverPagination?.total ?? sortedData.length;
  const totalPages = Math.ceil(totalRows / activePageSize);

  const paginatedData = useMemo(
    () => {
      if (!isPaginationEnabled) {
        return sortedData;
      }

      if (serverPagination) {
        return sortedData;
      }

      return sortedData.slice(
        (activePage - 1) * activePageSize,
        activePage * activePageSize,
      );
    },
    [activePage, activePageSize, isPaginationEnabled, serverPagination, sortedData],
  );

  const totalPendValue = useMemo(
    () => filteredData.reduce((sum, item) => sum + Number(item.amount), 0),
    [filteredData],
  );

  const skeletonRows = useMemo(
    () => Array.from({ length: activePageSize }),
    [activePageSize],
  );

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc";

    if (sortConfig?.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    setSortConfig({ key, direction });
  };

  const handlePageChange = (nextPage: number) => {
    const safePage = Math.min(Math.max(nextPage, 1), totalPages || 1);

    if (serverPagination) {
      serverPagination.onPageChange(safePage);
      return;
    }

    setCurrentPage(safePage);
  };

  const handlePageSizeChange = (nextPageSize: number) => {
    if (serverPagination) {
      serverPagination.onPageSizeChange(nextPageSize);
      return;
    }

    setPageSize(nextPageSize);
    setCurrentPage(1);
  };

  const renderCellContent = (value: any, key: string) => {
    if (key === "status") {
      return (
        <Badge
          variant={
            value === "completed" || value === "تم التسديد"
              ? "default"
              : value === "جاري التسديد"
                ? "secondary"
                : "destructive"
          }
          className="capitalize text-center"
        >
          {value}
        </Badge>
      );
    }

    if (key === "email") {
      return <span className="text-muted-foreground">{value}</span>;
    }

    if (key === "startedBy") {
      const label = stringifyTableValue(value) || "غير محدد";
      return (
        <Badge
          variant="outline"
          className={`capitalize text-center border-0 ${getTextColorClassByName(label)}`}
        >
          {label}
        </Badge>
      );
    }

    if (
      key === "createdAt" ||
      key === "date" ||
      key === "timestamp" ||
      key === "lastUpdate" ||
      key === "modifiedAt" ||
      key === "reviewedAt"
    ) {
      return (
        <span className="text-muted-foreground">
          {new Date(value).toLocaleString("en-GB")}
        </span>
      );
    }

    if (key === "amount" && amountBold) {
      return <span className="text-primary text-xl font-extrabold">{value}</span>;
    }

    if (key === "total") {
      return (
        <span>{value.toLocaleString("en-EG", { minimumFractionDigits: 0 })}</span>
      );
    }

    if (key === "balance" || key === "avgAmount") {
      return <span>{value.toFixed(0)}</span>;
    }

    if (key === "description") {
      return <span className="line-clamp-3 w-64">{stringifyTableValue(value)}</span>;
    }

    if (key === "imageUrl") {
      return (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          title={value}
          className="inline-flex max-w-[150px] items-center gap-2 truncate px-2 py-1 text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
        >
          <span className="truncate">View Image</span>
          <svg
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M14 3h7v7M10 14L21 3M21 14v7h-7" />
          </svg>
        </a>
      );
    }

    return stringifyTableValue(value);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && (
              <CardDescription className="mt-2">{description}</CardDescription>
            )}
            {totalPend && (
              <CardDescription className="mt-2">{totalPendValue}</CardDescription>
            )}
          </div>
          {searchable && (
            <div className="flex w-full max-w-sm items-center space-x-2">
              <div className="relative w-full">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    handlePageChange(1);
                  }}
                  className="pl-8"
                />
              </div>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-x-auto rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                {visibleColumns.map((column) => (
                  <TableHead className="text-center" key={column.key}>
                    {column.sortable ? (
                      <Button
                        variant="ghost"
                        onClick={() => handleSort(column.key)}
                        className="h-auto p-0 font-medium"
                      >
                        {column.label}
                        {sortConfig?.key === column.key && (
                          <span className="ml-1">
                            {sortConfig.direction === "asc" ? "↑" : "↓"}
                          </span>
                        )}
                      </Button>
                    ) : (
                      column.label
                    )}
                  </TableHead>
                ))}
                {renderRowActions && <TableHead>{actionsLabel}</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                skeletonRows.map((_, rowIndex) => (
                  <TableRow key={`skeleton-${rowIndex}`}>
                    {visibleColumns.map((column) => (
                      <TableCell key={column.key}>
                        <Skeleton className="h-4 w-full rounded-md" />
                      </TableCell>
                    ))}
                    {renderRowActions && (
                      <TableCell>
                        <Skeleton className="h-4 w-16 rounded-md" />
                      </TableCell>
                    )}
                  </TableRow>
                ))
              ) : paginatedData.length > 0 ? (
                paginatedData.map((row, index) => (
                  <TableRow
                    key={row._id ?? index}
                    className={getRowClassName ? getRowClassName(row) : ""}
                  >
                    {visibleColumns.map((column) => {
                      const value = column.accessor ? column.accessor(row) : row[column.key];

                      return (
                        <TableCell className="text-center" key={column.key}>
                          {renderCellContent(value, column.key)}
                        </TableCell>
                      );
                    })}
                    {renderRowActions && (
                      <TableCell>{renderRowActions(row)}</TableCell>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={visibleColumns.length + (renderRowActions ? 1 : 0)}
                    className="text-center"
                  >
                    {emptyMessage}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <span className="text-sm text-muted-foreground">
            عدد الاسطر : {totalRows || 0}
          </span>
          <div
            className={
              isPaginationEnabled ? "flex items-center space-x-2" : "hidden"
            }
          >
            <span className="text-sm text-muted-foreground">
              عدد الاسطر في الصفحة :
            </span>
            <select
              className="rounded border px-2 py-1 text-sm"
              value={activePageSize}
              onChange={(event) => handlePageSizeChange(Number(event.target.value))}
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
          <div
            className={
              isPaginationEnabled ? "flex items-center space-x-2" : "hidden"
            }
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(activePage - 1)}
              disabled={activePage === 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <span className="text-sm">
              Page {activePage} of {totalPages || 1}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(activePage + 1)}
              disabled={activePage === totalPages || totalPages === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
