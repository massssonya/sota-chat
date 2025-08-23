import { Message } from "@/types/message";
import { Textarea } from "@heroui/input";

export const ChatMessage = ({ message }: { message: Message }) => {
	const createdAt = `Created at: ${message.createdAt.toLocaleString()}`;
	return (
		<div className={`flex ${message.isSent ? "flex-row-reverse" : "flex-row"}`}>
			<div className="flex flex-col w-3/5">
				<Textarea
					disabled
					value={message.text}
					color={message.isSent ? "primary" : "secondary"}
				/>
				<span
					className={`text-xs text-gray-500 ${
						message.isSent ? "text-left" : "text-right"
					}`}
				>
					{createdAt}
				</span>
			</div>
		</div>
	);
};
