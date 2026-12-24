import type { Lang } from "@/components/lang-provider";
import { toast, Slide } from "react-toastify";

export const handleCopyEmail = (email: string, lang: Lang) => {
  const isEn = lang === "en";

  navigator.clipboard
    .writeText(email)
    .then(() => {
      toast.success(isEn ? "Email copied to clipboard" : "이메일이 클립보드에 복사되었습니다", {
        position: "bottom-left",
        autoClose: 1200,
        hideProgressBar: true,
        pauseOnHover: true,
        transition: Slide,
        style: {
          width: "320px",
          textAlign: "center",
          marginLeft: "15px",
        },
      });
    })
    .catch((err) => {
      toast.error(isEn ? "Could not copy the email. Please try again." : "이메일 복사 실패: 다시 시도해주세요.", {
        position: "bottom-left",
        autoClose: 1200,
        hideProgressBar: true,
        pauseOnHover: true,
        transition: Slide,
        style: {
          width: "320px",
          textAlign: "center",
          marginLeft: "15px",
        },
      });
      console.error("이메일 복사 실패:", err);
    });
};
