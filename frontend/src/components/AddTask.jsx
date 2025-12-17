import { CirclePlus } from "lucide-react";
import { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AddTask({
  setStep,
  setOrgname,
  setDesg,
  setNum,
  orgname,
  desg,
  num,
}) {
  const [section, setAction] = useState(1);

  function handleNext() {
    if (!orgname || !desg || !num) {
      console.log("enter all fields");
      return;
    }
    setStep(2);
  }
  if (section === 1) {
    return (
      <>
        <div className="flex w-full h-full justify-center items-center flex-col gap-2 ">
          <div
            onClick={() => setAction(2)}
            className="  rounded-full flex items-center justify-center cursor-pointer hover:scale-105 "
          >
            <CirclePlus size={400} className="text-gray-200" />
          </div>
          <div className="text-4xl font-extrabold text-gray-200 ">
            Add New Task
          </div>
        </div>
      </>
    );
  } else {
    return (
      <>
        <div className="flex h-full justify-center items-center flex-col gap-2 ">
          <Card className="flex  ">
            <CardHeader>
              <CardTitle>General Details</CardTitle>
              <CardDescription>
                Enter following general details to start a new task
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col">
                <div className="space-y-2">
                  <div className="text-sm font-semibold">
                    Enter Organization Name
                  </div>
                  <input
                    type="text"
                    value={orgname}
                    onChange={(e) => {
                      setOrgname(e.target.value);
                    }}
                    className="border px-3 py-2 md:w-sm w-full mb-2"
                  />
                </div>
                <div className="space-y-2 ">
                  <div className="  text-sm font-semibold">
                    Enter Designation/Role
                  </div>
                  <input
                    type="text"
                    value={desg}
                    onChange={(e) => setDesg(e.target.value)}
                    className=" border px-3 py-2 md:w-sm w-full mb-2"
                  />
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold">
                    Enter Number of candidates to be shortlisted
                  </div>
                  <input
                    type="text"
                    value={num}
                    onChange={(e) => setNum(e.target.value)}
                    className="border px-3 py-2 md:w-sm w-full mb-2"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <div className="flex justify-around w-full mt-">
                <button
                  onClick={() => setAction(1)}
                  className="hover:underline font-semibold text-lg text-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleNext()}
                  className="bg-black cursor-pointer hover:scale-105 text-white px-5 py-2 rounded-xl text-lg font-medium shadow-md transition"
                >
                  Next
                </button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </>
    );
  }
}
