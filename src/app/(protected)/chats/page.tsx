"use client";

import ChatForm from "@/components/UI/chat/chat-form";
import { Skeleton } from "@heroui/skeleton";
import { useSession } from "next-auth/react";

export default function UserPage() {
	const { data: session } = useSession();

	return (
		<div className="flex flex-row gap-4 w-[1024px]">
			<Skeleton className="basis-1/3" />
			<ChatForm className="basis-2/3 h-[calc(100vh-120px)]" />
		</div>
	);
}
