"use client";

import { Message } from "@/types/message";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { v4 as uuidv4 } from "uuid";

const clientId = uuidv4();

export const useSocket = () => {
	const [socket, setSocket] = useState<Socket | null>(null);
	const [isConnected, setIsConnected] = useState(false);
	const [messages, setMessages] = useState<Message[]>([]);

	useEffect(() => {
		const socketIo = io();

		socketIo.on("connect", () => {
			setIsConnected(true);
		});

		socketIo.on("disconnect", () => {
			setIsConnected(false);
		});

		socketIo.on("chat message", (msg: Message & { clientId?: string }) => {
			if (msg.clientId === clientId) return;

			const normalized: Message = {
				...msg,
				createdAt: new Date(msg.createdAt),
				updatedAt: new Date(msg.updatedAt),
				isSent: false
			};

			setMessages((prevMessages) => [...prevMessages, normalized]);
		});

		setSocket(socketIo);

		return () => {
			socketIo.disconnect();
		};
	}, []);

	const sendMessage = (message: Message) => {
		if (socket) {
			socket.emit("chat message", {
				...message,
				clientId
			});
		}
	};

	return { isConnected, messages, sendMessage, setMessages };
};
