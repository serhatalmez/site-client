// import "@/app/battles/components/Loader/Loader.scss";

const Loader = ({ type }: { type?: string }) => {
  return (
    <div
      className={`flex size-full animate-pulse items-center justify-center rounded-md border border-secondary text-3xl font-bold text-secondary ${type || ""}`}
    >
      +
    </div>
  );
};

export default Loader;
