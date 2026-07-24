const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function getUpcomingInvoice() {
  const response = await fetch(
    `${API_URL}/organizations/1/billing/upcoming-invoice`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Upcoming invoice API failed: ${response.status}`);
  }

  return response.json();
}

export async function getInvoices() {
  const response = await fetch(
    `${API_URL}/organizations/1/invoices`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Invoices API failed: ${response.status}`);
  }

  return response.json();
}