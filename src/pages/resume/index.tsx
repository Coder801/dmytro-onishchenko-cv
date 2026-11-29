import { ResumeView } from "@/components/ResumeView";

// The main resume (/ redirects here): the full-stack + AI version, the same
// as /roles/fullstack. The frontend version is at /roles/senior-frontend.
const ResumePage = () => <ResumeView resumeQuery={{ role: "fullstack" }} />;

export default ResumePage;
