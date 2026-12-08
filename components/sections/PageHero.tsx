export default function PageHero({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: { label: string; href: string } }) {
  return (
    <section className="overflow-hidden border-b border-line bg-cream">
      <div className="container-page relative py-8 sm:py-10 lg:py-16">
        <div className="absolute -right-24 top-4 h-44 w-44 rounded-full border-[34px] border-mustard/10" />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/65">{description}</p>
        {action && <a href={action.href} className="btn-primary mt-6">{action.label}</a>}
      </div>
    </section>
  );
}
