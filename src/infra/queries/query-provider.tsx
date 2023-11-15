import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "./quert-client";

const QueryProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

export default QueryProvider;
