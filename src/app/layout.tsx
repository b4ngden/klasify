export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
  return (
    <html data-layout="topnav">
        {children}
    </html>
  );
}
