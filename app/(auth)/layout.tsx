import { ThemeProvider } from "@/shared/context/ThemeContext";
import { Toaster } from "sonner";

export default function AuthLayout({ children }: LayoutProps<"/">) {
    return (
        <ThemeProvider>
            {children}
            <Toaster position="top-right" richColors />
        </ThemeProvider>
    );
}
