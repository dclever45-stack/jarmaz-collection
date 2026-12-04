import Link from "next/link";
import {
  getItemsForOrders,
  getMessages,
  getRecentOrders,
  getStudioStats,
} from "@/db/queries";
import { ADMIN_CODE, isStudioAuthed } from "@/lib/auth";
import { formatDate, formatPrice } from "@/lib/format";
import { site, waLink } from "@/lib/site";
import OrderStatusSelect from "@/components/studio/OrderStatusSelect";
import PermanentAccessCard from "@/components/studio/PermanentAccessCard";
import StudioLogin from "@/components/studio/StudioLogin";
import StudioLogout from "@/components/studio/StudioLogout";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default async function StudioPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const invalidLink = sp.error === "1";
  const authed = await isStudioAuthed();
  if (!authed) return <StudioLogin invalidLink={invalidLink} />;

  const [stats, orders, enquiries] = await Promise.all([
    getStudioStats(),
    getRecentOrders(60),
    getMessages(30),
  ]);
  const items = await getItemsForOrders(orders.map((order) => order.id));
  const itemsByOrder = new Map<number, typeof items>();
  items.forEach((item) => {
    const list = itemsByOrder.get(item.orderId) ?? [];
    list.push(item);
    itemsByOrder.set(item.orderId, list);
  });

  const kpis = [
    { label: "Orders received", value: stats.orders.toLocaleString("en-NG") },
    { label: "Awaiting confirmation", value: stats.pending.toLocaleString("en-NG") },
    { label: "Revenue reserved", value: formatPrice(stats.revenue) },
    { label: "Pieces in catalogue", value: stats.pieces.toLocaleString("en-NG") },
    { label: "Enquiries", value: stats.messages.toLocaleString("en-NG") },
  ];

  return (
    <section className="min-h-screen bg-cream pb-24 pt-28">
      <header className="border-b border-ink/10 bg-ink text-ivory">
        <div className="shell flex flex-wrap items-center justify-between gap-6 py-8">
          <div>
            <p className="eyebrow text-gold-light">Owner dashboard</p>
            <h1 className="mt-3 font-display text-3xl md:text-4xl">JARMAZ Studio</h1>
            <p className="mt-2 text-sm text-ivory/70">
              {site.address} · {site.whatsappDisplay}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={waLink("Checking today's orders.")} target="_blank" rel="noreferrer" className="btn btn-gold">
              <span>Open WhatsApp</span>
            </a>
            <Link href="/shop" className="btn btn-outline-light">
              <span>View shop</span>
            </Link>
            <StudioLogout />
          </div>
        </div>
      </header>

      <div className="shell mt-10">
        <div className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="bg-cream p-6">
              <p className="tabular font-display text-3xl text-pine">{kpi.value}</p>
              <p className="mt-2 text-[0.64rem] uppercase tracking-[0.18em] text-stone">
                {kpi.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <PermanentAccessCard code={ADMIN_CODE} />
        </div>

        <div className="mt-12 grid gap-10 xl:grid-cols-[1.6fr_1fr]">
          {/* orders */}
          <div>
            <h2 className="font-display text-2xl">Recent orders</h2>
            {orders.length === 0 ? (
              <p className="mt-6 border border-dashed border-ink/20 bg-ivory p-8 text-center text-sm text-stone">
                No orders yet. When a customer reserves a piece on the site it will appear here.
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto border border-ink/12 bg-cream">
                <table className="w-full min-w-[46rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/10 bg-ivory">
                      {["Reference", "Placed", "Customer", "Items", "Total", "Status"].map((head) => (
                        <th
                          key={head}
                          className="px-4 py-3 text-[0.6rem] uppercase tracking-[0.16em] text-stone"
                        >
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => {
                      const lines = itemsByOrder.get(order.id) ?? [];
                      return (
                        <tr key={order.id} className="border-b border-ink/8 align-top last:border-0">
                          <td className="px-4 py-3">
                            <Link
                              href={`/order/${order.reference}`}
                              className="link-underline font-display tracking-[0.1em] text-pine"
                            >
                              {order.reference}
                            </Link>
                          </td>
                          <td className="px-4 py-3 text-stone">{formatDate(order.createdAt)}</td>
                          <td className="px-4 py-3">
                            <p className="font-medium">{order.customerName}</p>
                            <p className="text-xs text-stone">{order.phone}</p>
                            <p className="text-xs text-stone">
                              {order.deliveryType === "pickup" ? "Shop pickup" : order.city}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <ul className="space-y-1 text-xs text-stone">
                              {lines.map((line) => (
                                <li key={line.id}>
                                  {line.quantity} × {line.name}
                                  {line.size ? ` (${line.size})` : ""}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="tabular px-4 py-3 font-medium">
                            {formatPrice(order.total)}
                          </td>
                          <td className="px-4 py-3">
                            <OrderStatusSelect
                              reference={order.reference}
                              status={order.status}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* enquiries */}
          <div>
            <h2 className="font-display text-2xl">Enquiries</h2>
            {enquiries.length === 0 ? (
              <p className="mt-6 border border-dashed border-ink/20 bg-ivory p-8 text-center text-sm text-stone">
                No messages yet. Contact-form submissions land here.
              </p>
            ) : (
              <ul className="mt-5 space-y-4">
                {enquiries.map((message) => (
                  <li key={message.id} className="border border-ink/12 bg-ivory p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-display text-base">{message.name}</p>
                        <p className="mt-0.5 text-xs text-stone">
                          {message.phone}
                          {message.email ? ` · ${message.email}` : ""}
                        </p>
                      </div>
                      <span className="shrink-0 border border-gold/40 px-2 py-1 text-[0.58rem] uppercase tracking-[0.16em] text-gold-deep">
                        {message.subject}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink/85">{message.body}</p>
                    <p className="mt-3 text-[0.62rem] uppercase tracking-[0.16em] text-stone">
                      {formatDate(message.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
