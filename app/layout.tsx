import "@fontsource-variable/inter/index.css";
import "./style.css";
export const metadata = {
  title: "Mohamed Mahasuf Wazeed | Full-Stack Developer & Aspiring AI Engineer",
  description:
    "Explore software projects, internships and AI work by Mohamed Mahasuf Wazeed, a VISTAS student and full-stack developer in Chennai, India.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.classList.add('light')}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
