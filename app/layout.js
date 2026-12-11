import "./globals.css";

export const metadata = {
  title: "student_management",
  description: "A simple student management system.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
