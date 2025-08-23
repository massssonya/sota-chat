import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { HeroUIProvider } from "@heroui/system";
import Title from "@/components/UI/layout/title";
import { siteConfig } from "@/config/site.config";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"]
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"]
});

export const metadata: Metadata = {
	title: siteConfig.title,
	description: siteConfig.description
};

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<HeroUIProvider>
					<div className="flex min-h-screen flex-col justify-between">
						<div className="flex flex-col">
							<main
								className={`flex flex-col max-w-[1024px] mx-auto px-[24px] justify-start items-center`}
							>
								<Title />
								{children}
							</main>
						</div>
					</div>
				</HeroUIProvider>
			</body>
		</html>
	);
}
