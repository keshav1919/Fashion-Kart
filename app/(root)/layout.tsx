import Footer from "@/shared/components/footer";
import Header from "@/shared/components/header";
import { ThemeProvider } from "@/shared/context/ThemeContext";

export default function MainLayout({ children }: LayoutProps<"/">) {
    return (
        <ThemeProvider>
            <Header />
            {children}
            <Footer />
        </ThemeProvider>
    );
}
