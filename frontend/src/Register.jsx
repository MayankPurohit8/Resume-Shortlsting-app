import { Mail, X, Eye, EyeOff } from "lucide-react";
import google from "./assets/icons-google.svg";
import { useRef, useState } from "react";
import { useNavigate } from "react-router";

function Def({ setEmailOption }) {
  return (
    <>
      <div className="text-md font-bold text-gray-500">
        Welcome to RankerAI!
      </div>
      <div className="grid grid-cols-2 space-x-5">
        <div
          className="transition-all cursor-pointer hover:-mt-1 shadow hover:bg-gray-50 hover:shadow-xl rounded-lg px-5 py-5 w-70 border flex justify-between items-center-safe"
          onClick={() => setEmailOption(true)}
        >
          <Mail size={48} color="gray" />
          <div className="text-xl font-semibold">Email</div>
        </div>
        <div className="transition-all cursor-pointer hover:-mt-1 shadow hover:bg-gray-50 hover:shadow-xl rounded-lg px-5 py-5 w-70 border flex justify-between items-center-safe">
          <img src={google} alt="" />
          <div className="text-xl font-semibold">Google</div>
        </div>
      </div>
      <div className="text-lg">
        Already registered?
        <a href="/auth/signIn" className="ml-4 text-blue-800">
          Sign In
        </a>
      </div>
    </>
  );
}

function SignInEmail({
  password,
  seePassword,
  seeConfirmPassword,
  setPassword,
  setSeePassword,
  setSeeConfirmPassword,
  setEmailOption,
}) {
  const divRef = useRef(null);

  const handleFocus = () => {
    divRef.current.focus();
  };
  return (
    <>
      <div className="text-md font-bold text-gray-500">Enter Details</div>
      <div className="w-1/4 flex flex-col items-center gap-4">
        <div className="w-full">
          <div className="font-semibold">Full Name</div>
          <input
            type="text"
            className="text-xl border-b-2 bg-gray-100 px-2 py-3 w-full outline-0 focus:ring-1 ring-gray-300"
          />
        </div>
        <div className="w-full">
          <div className="font-semibold">Email</div>
          <input
            type="text"
            className="text-xl border-b-2 bg-gray-100 px-2 py-3 w-full outline-0 focus:ring-1 ring-gray-300"
          />
        </div>
        <div className="w-full relative">
          <div className="font-semibold">Password</div>
          <div
            className="text-xl  border-b-2 bg-gray-100 px-3 py-3 w-full focus:ring-1 ring-gray-500"
            ref={divRef}
            tabIndex={0}
          >
            <input
              onClick={() => handleFocus()}
              type={seePassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="text-xl outline-0 w-8/10"
            />
          </div>
          <div
            className="absolute top-10 right-5"
            onClick={() => setSeePassword(!seePassword)}
          >
            {seePassword ? <Eye /> : <EyeOff />}
          </div>
        </div>

        <div className="w-full relative">
          <div className="font-semibold">Confirm Password</div>
          <input
            type={seeConfirmPassword ? "text" : "password"}
            className="relative text-xl border-b-2 bg-gray-100 px-2 py-3 w-full outline-0 focus:ring-1 ring-gray-500"
          />
          <div
            className="absolute top-10 right-5"
            onClick={() => setSeeConfirmPassword(!seeConfirmPassword)}
          >
            {seeConfirmPassword ? <Eye /> : <EyeOff />}
          </div>
        </div>

        <div className="flex justify-around w-full mt-5">
          <button
            onClick={() => setEmailOption(false)}
            className="cursor-pointer bg-white text-black px-7 py-3 rounded-xl text-lg font-medium hover:underline transition"
          >
            Back
          </button>
          <button className="bg-black cursor-pointer hover:scale-105 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-md transition">
            Continue
          </button>
        </div>
      </div>
    </>
  );
}

// --- Register Component ---
function Register() {
  let navigate = useNavigate();
  const [emailOption, setEmailOption] = useState(false);
  const [seePassword, setSeePassword] = useState(false);
  const [seeConfirmPassword, setSeeConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");

  return (
    <div className="w-screen h-screen flex items-center justify-center flex-col gap-5">
      <div className="fixed w-full top-0 h-20 flex justify-between items-end px-10">
        <div className="font-bold text-3xl">RankerAI</div>
        <div
          className="hover:bg-gray-200 p-3 rounded-full"
          onClick={() => navigate("/")}
        >
          <X size={30} />
        </div>
      </div>
      <div className="text-5xl font-semibold">Register</div>

      {emailOption ? (
        <SignInEmail
          password={password}
          seePassword={seePassword}
          seeConfirmPassword={seeConfirmPassword}
          setPassword={setPassword}
          setSeePassword={setSeePassword}
          setSeeConfirmPassword={setSeeConfirmPassword}
          setEmailOption={setEmailOption}
        />
      ) : (
        <Def setEmailOption={setEmailOption} />
      )}
    </div>
  );
}

export default Register;
