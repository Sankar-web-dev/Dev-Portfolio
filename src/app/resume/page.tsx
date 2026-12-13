import { redirect } from "next/navigation";
import { BASE_PATH } from "@/lib/base-path";

export default function ResumeRedirectPage() {
  redirect(`${BASE_PATH}/resume.pdf`);
}
