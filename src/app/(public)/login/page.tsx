"use client";

import ModalComponent from "@/components/common/modal";
import LoginForm from "@/forms/login.form";
import { useRouter } from "next/navigation";

const LoginPage = () => {
	const router = useRouter();
	return (
		<section className="h-[calc(100vh-120px)] flex flex-col items-center justify-center">
			<ModalComponent
				title={<h1 className="text-3xl text-black">Войдите в аккаунт</h1>}
				content={<LoginForm onClose={() => router.push("/")} />}
			/>
		</section>
	);
};

export default LoginPage;
