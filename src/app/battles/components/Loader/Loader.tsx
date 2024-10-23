import "@/app/battles/components/Loader/Loader.scss";

const Loader = ({ type }: { type?: string }) => {
  return (
    <div className={`loader-container ${type ? type : ""}`}>
      <div className="loader"></div>
    </div>
  );
};

export default Loader;
