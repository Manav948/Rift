type CardProps = {
  title: string;
  description: string;
};

const Card = ({ title, description }: CardProps) => {
  return (
    <article className="relative h-full min-h-55 w-full overflow-hidden bg-[#0d0d11] p-7 sm:p-9">
      <div className="absolute -top-7 -right-5 size-24 rounded-full bg-white" aria-hidden="true" />
      <h3 className="relative text-xl font-bold text-white">{title}</h3>
      <p className="relative mt-3 text-sm leading-6 text-white/65">{description}</p>
    </article>
  );
};

export default Card;
