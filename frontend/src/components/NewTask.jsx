import { useState } from "react";
import AddTask from "./AddTask";
import JobDescription from "./JobDescription";
import ResumeInput from "./ResumeInput";
export default function NewTask() {
  const [step, setStep] = useState(1);
  const [orgname, setOrgname] = useState("");
  const [desg, setDesg] = useState("");
  const [num, setNum] = useState("");
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    requiredSkills: "",
    minExp: "",
    education: "",
    preferredSkills: "",
    mustHaveKeywords: "",
    jobDescription: "",
    location: "",
    employmentType: "Full-time",
    minSalary: "",
    maxSalary: "",
  });
  function renderComponent() {
    switch (step) {
      case 1:
        return (
          <AddTask
            setStep={setStep}
            setOrgname={setOrgname}
            setDesg={setDesg}
            setNum={setNum}
            orgname={orgname}
            desg={desg}
            num={num}
          />
        );
      case 2:
        return (
          <JobDescription
            setStep={setStep}
            orgname={orgname}
            desg={desg}
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 3:
        return (
          <ResumeInput
            orgname={orgname}
            desg={desg}
            setFiles={setFiles}
            files={files}
          />
        );
    }
  }
  return (
    <>
      <div className=" h-full">{renderComponent()}</div>
    </>
  );
}
