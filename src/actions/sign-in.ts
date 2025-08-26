"use server";

import { signIn } from "next-auth/react";

export async function signInWithCredentials(email: string, password: string) {
	try {
		await signIn("credentials", { email, password, redirect: false });
	} catch (error) {
		console.error("Ошибка авторизации:", error);
		throw error;
	}
}
