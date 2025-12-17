import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./ui/card";

export default function JobDescription({
  orgname,
  desg,
  setStep,
  setFormData,
  formData,
}) {
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <div className="p-2 overflow-scroll">
        <header className="flex text-xl px-5 gap-5 py-2 items-baseline">
          <div className="font-bold">{orgname}</div>|
          <div className="text-gray-500">{desg}</div>
        </header>

        <div className="mt-10">
          <Card className="flex border-0 shadow-none">
            <CardHeader>
              <CardTitle>Job Requirements</CardTitle>
              <CardDescription>
                Enter necessary information regarding the job requirements
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-4 space-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Required Skills (comma separated)
                </label>
                <input
                  type="text"
                  name="requiredSkills"
                  value={formData.requiredSkills}
                  onChange={handleChange}
                  placeholder="e.g. React, Node.js, MongoDB"
                  className="border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Minimum Experience (years)
                </label>
                <input
                  type="number"
                  name="minExp"
                  value={formData.minExp}
                  onChange={handleChange}
                  placeholder="e.g. 2"
                  className="border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Required Education
                </label>
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  placeholder="e.g. B.Tech CSE"
                  className="border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Preferred Skills (optional)
                </label>
                <input
                  type="text"
                  name="preferredSkills"
                  value={formData.preferredSkills}
                  onChange={handleChange}
                  placeholder="e.g. Docker, TypeScript"
                  className="border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Must-Have Keywords
                </label>
                <input
                  type="text"
                  name="mustHaveKeywords"
                  value={formData.mustHaveKeywords}
                  onChange={handleChange}
                  placeholder="e.g. REST APIs, Microservices"
                  className="border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Full Job Description
                </label>
                <textarea
                  name="jobDescription"
                  rows="6"
                  value={formData.jobDescription}
                  onChange={handleChange}
                  placeholder="Paste the job description here..."
                  className="border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Job Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Bangalore"
                  className="border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Employment Type
                </label>
                <select
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                  className="border rounded-md px-3 py-2"
                >
                  <option>Full-time</option>
                  <option>Internship</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                </select>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col w-full gap-2">
                  <label className="text-sm font-medium text-gray-700">
                    Min Salary
                  </label>
                  <input
                    type="number"
                    name="minSalary"
                    value={formData.minSalary}
                    onChange={handleChange}
                    placeholder="e.g. 5 LPA"
                    className="border rounded-md px-3 py-2"
                  />
                </div>

                <div className="flex flex-col w-full gap-2">
                  <label className="text-sm font-medium text-gray-700">
                    Max Salary
                  </label>
                  <input
                    type="number"
                    name="maxSalary"
                    value={formData.maxSalary}
                    onChange={handleChange}
                    placeholder="e.g. 12 LPA"
                    className="border rounded-md px-3 py-2"
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter>
              <div className="flex justify-center gap-15 w-full mt-5">
                <button className="hover:underline font-semibold text-lg text-gray-500">
                  Cancel
                </button>

                <button
                  onClick={() => {
                    console.log("FORM DATA → ", formData);
                    setStep(3);
                  }}
                  className="bg-black cursor-pointer hover:scale-105 text-white px-5 py-2 rounded-xl text-lg font-medium shadow-md transition"
                >
                  Next
                </button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
}
