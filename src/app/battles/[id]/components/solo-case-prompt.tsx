import Image from "next/image";

interface SoloCasePromptProps {
  imageUrl: string;
  name: string;
}

const SoloCasePrompt: React.FC<SoloCasePromptProps> = ({ imageUrl, name }) => {
  return (
    <div className="absolute flex w-full items-center justify-center">
      <Image src={imageUrl} alt={name} width={172} height={172} />
    </div>
  );
};

export default SoloCasePrompt;
