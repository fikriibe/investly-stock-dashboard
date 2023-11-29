import Document, {
  DocumentContext,
  Head,
  Html,
  Main,
  NextScript,
} from "next/document";

export default class CustomDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    return Document.getInitialProps(ctx);
  }
  render() {
    const { locale } = this.props.__NEXT_DATA__;
    const dir = locale === "ar" || locale === "he" ? "rtl" : "ltr";

    return (
      <Html className="dark">
        <Head>
          {/* TODO: CHANGE TO REAL ICON */}
          <link href="/next.svg" rel="icon" sizes="32x32" />
        </Head>
        <body dir={dir} className="dark:bg-surface">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
