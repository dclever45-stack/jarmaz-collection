import CheckoutForm from "@/components/checkout/CheckoutForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Checkout",
  description: "Reserve your abaya, jalamia or prayer mat. Pay on delivery or by bank transfer.",
};

export default function CheckoutPage() {
  return (
    <section className="shell pb-20 pt-28 md:pt-36">
      <div className="max-w-2xl">
        <p className="eyebrow text-gold-deep">Almost yours</p>
        <h1 className="mt-4 font-display text-[2.4rem] leading-[1.06] md:text-5xl">
          Checkout — reserve now, pay on delivery.
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-stone">
          We confirm every order by phone or WhatsApp within 30 minutes during opening hours. No
          card details are taken on this site: pay the rider on delivery, or transfer to the
          account we send you after confirmation.
        </p>
      </div>
      <CheckoutForm />
    </section>
  );
}
