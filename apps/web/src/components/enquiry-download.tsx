import { FileDown } from "lucide-react";
import { useTranslations } from "next-intl";

import { enquiryPdfs } from "@/lib/enquiry-pdfs";

export const EnquiryDownload = ({
  form,
  className = "text-link",
}: {
  form: keyof typeof enquiryPdfs;
  className?: string;
}) => {
  const t = useTranslations("Common");

  return (
    <a
      className={className}
      download
      href={enquiryPdfs[form]}
      hrefLang="en"
      type="application/pdf"
    >
      <FileDown aria-hidden="true" size={18} />
      {form === "quick" ? t("quickEnquiryPdf") : t("tripEnquiryPdf")}
    </a>
  );
};
