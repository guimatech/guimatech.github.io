import "./globals.css";

export const metadata = {
  title: "Lucas Guimarães | Senior Backend Engineer",
  description:
    "Portfólio de Lucas Guimarães, engenheiro de software especialista em sistemas distribuídos, cloud, microserviços e plataformas de alto impacto.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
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
