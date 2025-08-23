"use client";

import { useSocket } from "@/hooks/use-socket";
import { Message } from "@/types/message";
import {
	Button,
	Form,
	Navbar,
	NavbarBrand,
	Textarea,
	User
} from "@heroui/react";
import { FormEvent, Ref, useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { ChatMessageGroup } from "./chat-message-group";

interface Props {
	className?: string;
}
const ChatForm = ({ className }: Props) => {
	const messagesEndRef = useRef<HTMLDivElement>(null);
	const { isConnected, messages, sendMessage, setMessages } = useSocket();
	const [inputMessage, setInputMessage] = useState("");

	useEffect(() => {
		if (messagesEndRef.current) {
			messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
		}
	}, [messages]);

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		if (!inputMessage.trim()) return;

		const newMessage: Message = {
			id: uuidv4(),
			text: inputMessage,
			createdAt: new Date(),
			updatedAt: new Date(),
			isSent: true
		};
		setMessages((prev) => [...prev, newMessage]);
		sendMessage(newMessage);
		setInputMessage("");
	};

	return (
		<Form
			onSubmit={handleSubmit}
			className={`container h-full flex flex-col gap-0 ${className}`}
		>
			<Navbar className="bg-gray-700">
				<NavbarBrand>
					<User name="John Doe" className="text-white" />
				</NavbarBrand>
			</Navbar>
			<div className="flex flex-col flex-1 w-full px-4 overflow-y-auto">
				<ChatMessageGroup messages={messages} messagesEndRef={messagesEndRef} />
			</div>
			<div className="w-full flex flex-row gap-2 justify-between max-w-[calc(100%-48px)] p-2 rounded">
				<Textarea
					placeholder="Enter your message"
					value={inputMessage}
					onChange={(e) => setInputMessage(e.target.value)}
				/>
				<Button
					isDisabled={!isConnected}
					type="submit"
					className="bg-blue-500 text-white"
				>
					Send
				</Button>
			</div>
		</Form>
	);
};

export default ChatForm;
