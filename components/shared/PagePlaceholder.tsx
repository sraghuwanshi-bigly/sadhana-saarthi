type PagePlaceholderProps = {
  title: string;
  description: string;
};

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="font-display text-4xl font-semibold text-brown">{title}</h1>
      <p className="mt-4 text-lg text-stone">{description}</p>
    </div>
  );
}
