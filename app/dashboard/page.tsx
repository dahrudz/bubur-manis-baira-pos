"use client";

import { TopAppBar } from "@/components/top-app-bar";
import { SideNav } from "@/components/side-nav";
import { BottomNav } from "@/components/bottom-nav";
import { useDashboard } from "@/lib/use-dashboard";
import { formatRupiah } from "@/lib/format";

export default function DashboardPage() {
  const {
    loading,
    error,
    totalRevenue,
    transactionCount,
    averageOrderValue,
    bestSellingMenu,
    recentTransactions,
  } = useDashboard();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <TopAppBar />
      <main className="flex flex-1 overflow-hidden">
        <SideNav />

        <section className="flex-1 overflow-y-auto bg-background p-4 md:p-5 xl:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-section-title text-section-title text-on-surface">
              Today's Sales
            </h2>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-8 text-center text-on-surface-variant">
              Loading today's sales...
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-error bg-error-container/10 p-8 text-center text-error">
              Unable to load dashboard data. {error}
            </div>
          ) : transactionCount === 0 ? (
            <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-8 text-center text-on-surface-variant">
              No transactions yet today.
            </div>
          ) : (
            <>
              <div className="grid gap-4 xl:grid-cols-4">
                <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6">
                  <p className="text-sm font-medium text-on-surface-variant">Total Revenue</p>
                  <p className="mt-4 text-3xl font-bold text-on-surface">
                    {formatRupiah(totalRevenue)}
                  </p>
                </div>
                <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6">
                  <p className="text-sm font-medium text-on-surface-variant">Total Transactions</p>
                  <p className="mt-4 text-3xl font-bold text-on-surface">
                    {transactionCount}
                  </p>
                </div>
                <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6">
                  <p className="text-sm font-medium text-on-surface-variant">Average Order Value</p>
                  <p className="mt-4 text-3xl font-bold text-on-surface">
                    {formatRupiah(averageOrderValue)}
                  </p>
                </div>
                <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6">
                  <p className="text-sm font-medium text-on-surface-variant">Best Selling Menu</p>
                  <p className="mt-4 text-lg font-semibold text-on-surface">
                    {bestSellingMenu?.menuName ?? "-"}
                  </p>
                  <p className="mt-1 text-sm text-on-surface-variant">
                    {bestSellingMenu?.quantity ?? 0} portions
                  </p>
                </div>
              </div>

              <section className="mt-8 rounded-3xl border border-outline-variant bg-surface-container-lowest p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-on-surface-variant">Recent Transactions</p>
                    <p className="text-xs text-on-surface-variant">
                      Latest 10 completed transactions today.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full table-auto border-separate border-spacing-y-3">
                    <thead>
                      <tr className="text-left text-sm font-semibold text-on-surface-variant">
                        <th className="pb-3">Time</th>
                        <th className="pb-3">Transaction #</th>
                        <th className="pb-3">Total</th>
                        <th className="pb-3">Payment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.slice(0, 10).map((trx) => {
                        const time = new Date(trx.created_at).toLocaleTimeString("id-ID", {
                          hour: "2-digit",
                          minute: "2-digit",
                        });
                        return (
                          <tr key={trx.id} className="border-t border-outline-variant/70">
                            <td className="py-4 text-sm text-on-surface-variant">{time}</td>
                            <td className="py-4 text-sm text-on-surface">{trx.transaction_number}</td>
                            <td className="py-4 text-sm text-on-surface">{formatRupiah(Number(trx.total))}</td>
                            <td className="py-4 text-sm text-on-surface-variant">{trx.payment_method}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
        </section>

        <div className="hidden xl:block xl:w-[260px]" />
      </main>

      <BottomNav />
    </div>
  );
}
