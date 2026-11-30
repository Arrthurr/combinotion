import "@/components/graphical/styles.css";
import "./globals.css";
import { Providers } from "./providers";
import { theme } from "@/components/graphical/theme";
import { previewCssVariables } from "@/components/graphical/lib/theme-model";

export const metadata = {
  title: "Joy for Books",
  description: "Thoughtful book operations for stronger school communities",
  robots: { index: false, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-color-preference="system"
      suppressHydrationWarning
      style={previewCssVariables(theme.theme, "light")}
    >
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
