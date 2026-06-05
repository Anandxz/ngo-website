import type { OrganisationFinancialReport } from "@prisma/client";

interface OrganisationFinancialStatusContentProps {
  reports: Pick<
    OrganisationFinancialReport,
    "id" | "yearLabel" | "receiptsPaymentsUrl" | "incomeExpenditureUrl" | "balanceSheetUrl" | "itReturnUrl"
  >[];
}

interface FinancialLink {
  label: string;
  href: string | null;
}

function getLinks(report: OrganisationFinancialStatusContentProps["reports"][number]): FinancialLink[] {
  return [
    { label: "Receipts and Payments", href: report.receiptsPaymentsUrl },
    { label: "Income and Expenditure", href: report.incomeExpenditureUrl },
    { label: "Balance Sheet", href: report.balanceSheetUrl },
    { label: "IT Return", href: report.itReturnUrl }
  ].filter((link) => Boolean(link.href));
}

export function OrganisationFinancialStatusContent({ reports }: OrganisationFinancialStatusContentProps) {
  return (
    <article className="max-w-[960px]">
      <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
        Transparency
      </p>
      <h2 className="mt-[10px] font-serifDisplay text-[36px] font-[800] leading-[1.08] tracking-[-0.02em] text-[#123f3d] md:text-[48px]">
        Organisational Financial Status
      </h2>

      <div className="mt-[28px] rounded-[22px] bg-[#123f3d] px-[22px] py-[16px] shadow-[0_18px_42px_rgba(18,63,61,0.16)]">
        <h3 className="font-serifDisplay text-[24px] font-[800] leading-none text-white md:text-[30px]">
          Financial Information
        </h3>
      </div>

      {reports.length === 0 ? (
        <p className="mt-[32px] rounded-[22px] border border-dashed border-[#b9cac1] bg-[#fbf7ec] px-[20px] py-[28px] text-center font-body text-[15px] font-[700] text-[#40524d]">
          No financial reports have been uploaded yet.
        </p>
      ) : (
        <ul className="mt-[22px] overflow-hidden rounded-[24px] border border-[#e2e8df] bg-[#fbf7ec] font-body text-[15px] font-[700] leading-[1.45] text-[#263936]">
          {reports.map((report) => {
            const links = getLinks(report);

            return (
              <li key={report.id} className="grid gap-[10px] border-b border-[#d7dfd5] px-[22px] py-[16px] last:border-b-0 md:grid-cols-[120px_1fr]">
                <span className="font-[900] text-[#123f3d]">{report.yearLabel}</span>
                <span>
                  {links.map((link, index) => (
                    <span key={link.label}>
                      <span className="text-[#263936]">{link.label}: </span>
                      <a
                        href={link.href ?? "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#0066c7] transition hover:text-[#b59a44] hover:underline"
                      >
                        View PDF
                      </a>
                      {index < links.length - 1 ? <span className="text-[#80908b]"> - </span> : null}
                    </span>
                  ))}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}
