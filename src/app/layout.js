import "@fontsource/outfit/300.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/800.css";
import "./globals.css";

export const metadata = {
  title: "Snackasm | The Unique Cafe Experience",
  description: "Snackasm The Unique Cafe - Premium dining experience featuring Fast Food, Chinese, and Street Food in Noida.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
