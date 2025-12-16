
import Dropdown from "./Dropdown";
import Accountno from "../home/Accountno";
import Header from "./Header";
import Button from "./Button";

function Home() {
  const bankOptions = [
    { value: "bank1", label: "Bank 1" },
    { value: "bank2", label: "Bank 2" },
    { value: "bank3", label: "Bank 3" },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#013941] p-4">
      <div className="w-full max-w-[640px] bg-white rounded-[30px] border border-white p-6">

        {/* Header */}
        <Header />

        {/* 🔥 FORM CONTENT — CENTERED ONCE */}
        <div className="flex flex-col items-center gap-6 mt-6">

          {/* Dropdown */}
          <Dropdown options={bankOptions} />

          {/* Inputs */}
          <Accountno label="Account number" placeholder="Enter your account" />
          <Accountno label="Account name" placeholder="ODUTUGA GBEKE" />

          {/* Button */}
          <div className="w-full flex justify-center">
            <Button text="Next" />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;









