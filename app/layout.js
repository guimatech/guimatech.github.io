import "./globals.css";

const title = "Lucas Guimarães | Senior Backend Engineer";
const description =
  "Lucas Guimarães is a backend engineer specializing in distributed systems, cloud, microservices and high-impact platforms.";
const metadataBase = new URL(
  process.env.GITHUB_PAGES === "true"
    ? "https://guimatech.github.io"
    : "https://www.guimaraes-lucas.com.br",
);

export const metadata = {
  metadataBase,
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Lucas Guimarães",
    title,
    description,
    images: [
      {
        url: "/social-card.png",
        width: 1200,
        height: 630,
        alt: "Lucas Guimarães — Senior Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social-card.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('portfolio-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}else if(matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.dataset.theme='dark'}}catch(e){}",
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
