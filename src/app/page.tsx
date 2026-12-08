import { StudentJourney } from "@/components/sections/student-journey";

export const revalidate = 3600;

export default function Home() {
  return <StudentJourney />;
}
