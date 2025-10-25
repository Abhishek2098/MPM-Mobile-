import Document, { Html, Head, Main, NextScript } from "next/document";

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head />
        <body className="min-h-screen bg-[#0B0B0C] text-zinc-100 antialiased">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}