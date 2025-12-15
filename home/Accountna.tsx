
interface AccountNaProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
   bg?: string;
}

const Accountna: React.FC<AccountNaProps> = ({
  label,
  placeholder = "",
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col mt-6 w-full max-w-[512px]">
      <label className="mb-2 text-[#013941] text-[16px]  font-outfit font-medium">{label}</label>
<input
  style={{ backgroundColor: "#F2F2F2" }}
  className="h-[60px] w-full px-6 rounded-full border border-[#E0E0E0] focus:outline-none"
/>



    </div>
  );
};

export default Accountna;

