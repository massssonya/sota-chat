"use client";

import ModalComponent from "@/components/common/modal";
import RegisterForm from "@/forms/register.form";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
	const router = useRouter();
	return (
		<section className="h-[calc(100vh-120px)] flex flex-col items-center justify-center">
			<ModalComponent
				title={<h1 className="text-3xl text-black">Пройдите регистрацию</h1>}
				content={<RegisterForm onClose={() => router.push("/")} />}
			/>
		</section>
	);
};

export default RegisterPage;
