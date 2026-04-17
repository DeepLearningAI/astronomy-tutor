import './globals.css';

export const metadata = {
  title: 'Astronomy Tutor',
  description: 'A lightweight astronomy tutor chatbot built with Next.js and OpenAI.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
