import { Ref } from "react";
import { ChatMessage } from "./chat-message";
import { Message } from "@/types/message";

export const ChatMessageGroup = ({
	messages,
	messagesEndRef
}: {
	messages: Message[];
	messagesEndRef: Ref<HTMLDivElement>;
}) => {
	return (
		<div className="px-2 py-4 flex flex-col gap-4 ">
			{messages.map((message) => (
				<ChatMessage key={message.id} message={message} />
			))}
			<div ref={messagesEndRef} />
		</div>
	);
};
