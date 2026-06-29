"use client";

import { useTranslation } from "react-i18next";
import { PageContentWrapper } from "@/modules/ui/components/page-content-wrapper";
import { PageHeader } from "@/modules/ui/components/page-header";

export const ContactsLoading = () => {
  const { t } = useTranslation();

  return (
    <PageContentWrapper>
      <PageHeader pageTitle={t("common.contacts")}>
        <div className="flex h-8 animate-pulse gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-24 rounded-md bg-slate-200" />
          ))}
        </div>
      </PageHeader>
      <div className="animate-pulse">
        <div className="mb-4 flex h-10 items-center gap-3 rounded-lg border border-slate-200 bg-slate-100 px-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-4 w-28 rounded-xl bg-slate-300" />
          ))}
        </div>
        <div className="grid gap-1">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="flex h-12 items-center gap-4 rounded-lg border border-slate-200 bg-white px-4">
              <div className="size-8 rounded-full bg-slate-200" />
              <div className="h-4 w-36 rounded-xl bg-slate-200" />
              <div className="h-4 w-52 rounded-xl bg-slate-200" />
              <div className="ml-auto h-4 w-20 rounded-xl bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </PageContentWrapper>
  );
};
