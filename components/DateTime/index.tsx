import { formatDate, formatDistanceRelative } from "@/utils/format-date";
import React from "react";

type DateTimeProps = {
  date: string;
} & React.ComponentPropsWithoutRef<"time">;

export default function DateTime({ date, ...props }: DateTimeProps) {
  return (
    <time {...props} dateTime={date} title={formatDistanceRelative(date)}>
      {formatDate(date)}
    </time>
  );
}
