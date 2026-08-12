import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: [
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
});

export const metadata: Metadata = {
  title: "Abdoulaye Mahamat Bokhit | Portfolio",

  description:
    "Network, Systems and Cybersecurity Engineer specialized in Zero Trust Architecture, Networking, Virtualization and Secure IT Infrastructures.",

  keywords: [
    "Network Engineer",
    "Systems Engineer",
    "Cybersecurity Engineer",
    "Network Security",
    "ZTNA",
    "Zero Trust",
    "Keycloak",
    "Pomerium",
    "Cloudflare",
    "Prometheus",
    "Grafana",
    "Virtualization",
    "Portfolio",
    "Abdoulaye Mahamat Bokhit",
  ],

  authors: [
    {
      name: "Abdoulaye Mahamat Bokhit",
    },
  ],

  openGraph: {
    title: "Abdoulaye Mahamat Bokhit | Portfolio",

    description:
      "Network • Systems • Cybersecurity Engineer",

    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`
          ${poppins.className}
          bg-black
          text-white
          antialiased
          overflow-x-hidden
          selection:bg-[#7B4F35]
          selection:text-white
        `}
      >
        {children}
      </body>
    </html>
  );
}