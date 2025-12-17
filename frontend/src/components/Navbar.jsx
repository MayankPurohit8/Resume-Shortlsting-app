import { useNavigate } from "react-router";
function Navbar() {
  let navigate = useNavigate();
  return (
    <>
      <div className="fixed flex justify-between items-center bg-gray-100/70 px-10 py-3  w-full">
        <div className="font-bold text-3xl">RankerAI</div>
        <div
          className={`flex gap-5 items-center transition-all delay-1000 duration-2000 ease-in-out
          `}
        >
          <button
            onClick={() => navigate("/auth/signIn")}
            className="bg-black cursor-pointer hover:scale-105 text-white px-2 py-2 rounded-xl text-lg font-medium shadow-md transition"
          >
            Get Started
          </button>
          <button className="border cursor-pointer  text-black px-2 py-2 rounded-xl text-lg font-medium hover:bg-gray-200 transition">
            Try Demo
          </button>
        </div>
      </div>
    </>
  );
}
export default Navbar;
