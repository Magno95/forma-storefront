import { operationsEnabled } from "@/lib/operations-db";
import { lookupCookie, lookupOrder } from "@/lib/order-operations";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { copy } from "@/lib/copy";
import { isLocale } from "@/lib/model";
import { storePath } from "@/lib/paths";
import { storeMetadata } from "@/lib/seo";
import { money } from "@/lib/commerce";
import { readReceipt, receiptCookie, validId } from "@/lib/store-server";

type Props = { params: Promise<{ locale: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return storeMetadata(locale, "confirmation", `${copy[locale].confirmation} · Forma`);
}

export default async function Confirmation({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const jar = await cookies();
  const key = jar.get(lookupCookie)?.value;
  const durable = operationsEnabled();
  const record = durable && validId(key) ? await lookupOrder(key) : undefined;
  const order = durable ? record : readReceipt(jar.get(receiptCookie)?.value);
  const waiting = record?.status === "paid_without_order";
  const labels = copy[locale];

  return (
    <section className="light-panel">
      <div className="shell confirmation content-pad">
        <h1 className="page-heading">{waiting ? labels.pendingConfirmation : order ? labels.confirmation : labels.missingOrder}</h1>
        {order && (
          <>
            <p className="page-description">{waiting ? labels.pendingDescription : labels.confirmationDescription}</p>
            <dl className="receipt">
              <div><dt>{labels.orderNumber}</dt><dd>{order.id}</dd></div>
              {record && <>
                <div><dt>{labels.paymentReference}</dt><dd>{record.payment_ref}</dd></div>
                <div><dt>{labels.shipping}</dt><dd>{waiting ? labels.waitingForOrder :
                  record.status === "shipped" ? labels.shipped : labels.awaitingDispatch}</dd></div>
              </>}
              <div><dt>{labels.payment}</dt><dd>{order.payment === "demo-apple-pay" ? labels.applePay : labels.demoCard}</dd></div>
              <div className="summary-total"><dt>{labels.total}</dt><dd>{money(order.total, locale)}</dd></div>
            </dl>
          </>
        )}
        <a className="primary-action" href={storePath(locale, "home")} data-cta="confirmation_home">
          {labels.backHome}
        </a>
      </div>
    </section>
  );
}
