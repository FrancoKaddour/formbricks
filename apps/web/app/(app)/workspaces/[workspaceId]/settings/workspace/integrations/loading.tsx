"use client";

import { useTranslation } from "react-i18next";
import { PageContentWrapper } from "@/modules/ui/components/page-content-wrapper";
import { PageHeader } from "@/modules/ui/components/page-header";

const Loading = () => {
  const { t } = useTranslation();

  return (
    <PageContentWrapper>
      <PageHeader pageTitle={t("common.integrations")} />
      <div className="grid animate-pulse grid-cols-3 place-content-stretch gap-4 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <div
            key={i}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-md bg-slate-200" />
              <div>
                <div className="mb-1 h-4 w-24 rounded-xl bg-slate-300" />
                <div className="h-3 w-16 rounded-xl bg-slate-200" />
              </div>
            </div>
            <div className="my-4 h-10 w-full rounded-md bg-slate-100" />
            <div className="flex gap-2">
              <div className="h-8 w-16 rounded-md bg-slate-200" />
              <div className="h-8 w-20 rounded-md bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </PageContentWrapper>
  );
};

export default Loading;
