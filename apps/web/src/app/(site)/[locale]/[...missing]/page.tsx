import { notFound } from "next/navigation";

export const generateMetadata = (): never => {
  notFound();
};

export default function MissingPage() {
  notFound();
}
