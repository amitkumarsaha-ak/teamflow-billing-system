import { getInvoices, getUpcomingInvoice } from "../../lib/api";

export const dynamic = "force-dynamic";

export default async function BillingPage() {
  const invoice = await getUpcomingInvoice();
  const invoices = await getInvoices();

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">
          Billing Dashboard
        </h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-lg font-semibold text-gray-700">
              Current Plan
            </h2>

            <p className="text-3xl font-bold text-blue-600">
              ${invoice.breakdown.basePrice}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-lg font-semibold text-gray-700">
              Active Members
            </h2>

            <p className="text-3xl font-bold text-green-600">
              {invoice.activeMembers}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-lg font-semibold text-gray-700">
              Credit Usage
            </h2>

            <p className="text-3xl font-bold text-purple-600">
              {invoice.creditsUsed}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-lg font-semibold text-gray-700">
              Upcoming Invoice
            </h2>

            <p className="text-3xl font-bold text-red-600">
              ${invoice.total}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow md:col-span-2">
            <h2 className="mb-3 text-lg font-semibold text-gray-700">
              Billing Period
            </h2>

            <p className="text-gray-600">
              {new Date(invoice.billingPeriodStart).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-2xl font-bold">
            Invoice History
          </h2>

          {invoices.length === 0 ? (
            <p className="text-gray-500">
              No invoices generated yet.
            </p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left">Invoice ID</th>
                  <th className="p-3 text-left">Total</th>
                </tr>
              </thead>

              <tbody>
                {invoices.map((item: any) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-3">
                      #{item.id}
                    </td>

                    <td className="p-3">
                      ${item.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </main>
  );
}