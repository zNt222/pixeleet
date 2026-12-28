import type { Metadata } from "next";
import { Library } from "@/components/pages/library";

export const metadata: Metadata = {
  title: "Emulation guides",
  description: "Short manuals to install an emulator for each classic console, on Windows, macOS, Linux and Android.",
};

export default function Page() {
  return <Library />;
}
