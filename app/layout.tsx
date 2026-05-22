import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Conduit — MCP Server',
  description:
    'A Model Context Protocol server that exposes a pgvector hybrid-retrieval engine as MCP tools, resources and prompts over Streamable HTTP.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
