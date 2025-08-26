import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import Title from "@/components/UI/layout/title";
import { siteConfig } from "@/config/site.config";
import { Providers } from "@/providers/provider";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth/auth";
import AppLoader from "@/hoc/app-loader";
import Header from "@/components/UI/layout/header";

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

export default async function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	const session = await getServerSession(authOptions);

	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<Providers session={session}>
					<AppLoader>
						<div className="flex min-h-screen flex-col justify-between">
							<div className="flex flex-col">
								<Header />
								<main
									className={`flex flex-col gap-4 max-w-[1024px] mx-auto my-3 px-[24px] justify-start items-center`}
								>
									{children}
								</main>
							</div>
						</div>
					</AppLoader>
				</Providers>
			</body>
		</html>
	);
}
