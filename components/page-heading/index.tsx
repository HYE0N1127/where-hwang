type Props = {
  title: string;
  description: string;
};

const PageHeading = ({ title, description }: Props) => {
  return (
    <div>
      <h1 className="text-[25px] leading-tight font-bold tracking-tight md:text-3xl">
        {title}
      </h1>
      <p className="mt-1 text-wh-muted">{description}</p>
    </div>
  );
};

export default PageHeading;
