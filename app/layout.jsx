
export const metadata = {
  title: "GB-ARMS | Green Bird College",
  description: "Academic Results Management System"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
