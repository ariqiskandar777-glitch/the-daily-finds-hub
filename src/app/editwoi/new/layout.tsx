import { admin } from "@/lib/entries";
export default async function NewStoryLayout({children}:{children:React.ReactNode}) {
  await admin();
  return children;
}
