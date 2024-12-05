// import "@/app/battles/components/Loader/Loader.scss";

const Loader = ({ type }: { type?: string }) => {
  return (
    <div
      className={`flex size-full animate-pulse cursor-pointer items-center justify-center rounded-md border border-secondary text-3xl font-bold text-secondary hover:animate-none hover:border-primary hover:text-primary hover:ease-in-out ${type ? type : ""}`}
    >
      +
    </div>
  );
};

export default Loader;
