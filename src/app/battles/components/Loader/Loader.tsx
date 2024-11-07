// import "@/app/battles/components/Loader/Loader.scss";

const Loader = ({ type }: { type?: string }) => {
  return (
    <div
      className={`flex items-center justify-center w-full h-full border border-secondary rounded-md animate-pulse text-secondary text-3xl font-bold hover:border-primary hover:text-primary cursor-pointer hover:animate-none hover:ease-in-out ${type ? type : ""}`}
    >
      +
    </div>
  );
};

export default Loader;
