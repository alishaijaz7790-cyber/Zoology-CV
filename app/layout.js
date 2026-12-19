import "./globals.css";

export const metadata = {
  title: "Alisha Ijaz | Zoologist | Educator | Frontend Developer",
  description:
    "Official portfolio of Alisha Ijaz, BS Zoology Graduate, Educator and Frontend Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}