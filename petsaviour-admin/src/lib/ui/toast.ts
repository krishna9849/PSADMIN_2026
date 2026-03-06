import { Notyf } from "notyf";
import "notyf/notyf.min.css";

let notyfInstance: Notyf | null = null;

function getNotyf() {
  if (typeof window === "undefined") return null;
  if (!notyfInstance) {
    notyfInstance = new Notyf({
      duration: 2600,
      position: {
        x: "right",
        y: "top",
      },
      ripple: true,
      dismissible: true,
      types: [
        {
          type: "success",
          background: "#f97316", // PetSaviour Orange
        },
        {
          type: "error",
          background: "#ef4444",
        },
      ],
    });
  }
  return notyfInstance;
}

export const toast = {
  success: (payload: string | Partial<import("notyf").INotyfNotificationOptions>) => getNotyf()?.success(payload),
  error: (payload: string | Partial<import("notyf").INotyfNotificationOptions>) => getNotyf()?.error(payload),
};
