"use client";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/navbar";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserDropdown } from "./user-dropdown";
import { User } from "next-auth";

const Header = () => {
	const session = useSession();
	const pathname = usePathname();
	const user = session.data?.user as User;

	return (
		<Navbar isBordered>
			<NavbarContent justify="start">
				<NavbarBrand className="mr-4">
					{/* <AcmeLogo /> */}
					<p className="hidden sm:block font-bold text-inherit">Sota Chat</p>
				</NavbarBrand>
				<NavbarContent className="hidden sm:flex gap-3">
					<NavbarItem isActive={pathname === "/chats"}>
						<Link color="foreground" href="/chats">
							Chats
						</Link>
					</NavbarItem>
				</NavbarContent>
			</NavbarContent>

			<NavbarContent as="div" className="items-center" justify="end">
				<UserDropdown user={user} />
			</NavbarContent>
		</Navbar>
	);
};

export default Header;
