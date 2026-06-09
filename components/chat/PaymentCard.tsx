import type { PaymentLinkData } from "@/lib/razorpay/links";

type PaymentCardProps = {
  data: PaymentLinkData;
};

export function PaymentCard({ data }: PaymentCardProps) {
  return (
    <div className="rounded-lg border border-sand bg-white p-4">
      <p className="text-sm font-medium text-brown">{data.programName}</p>
      <p className="mt-1 text-sm text-stone">₹{data.amount.toLocaleString("en-IN")}</p>
      <a
        href={data.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block rounded-lg bg-saffron px-4 py-2 text-sm font-medium text-white hover:bg-saffron-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        aria-label={`Book ${data.programName} for ₹${data.amount}`}
      >
        Book Now
      </a>
    </div>
  );
}
