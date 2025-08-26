"use client";

import { registerUser } from "@/actions/register";
import { validateEmail } from "@/utils/email";
import { Button, Form, Input } from "@heroui/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const RegisterForm = ({ onClose }: { onClose: () => void }) => {
	const router = useRouter();
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		confirmPassword: ""
	});

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		await registerUser(formData)
			.then(() => {
				router.push("/login");
			})
			.catch((e) => console.log(e))
			.finally(() => {
				setFormData({
					email: "",
					password: "",
					confirmPassword: ""
				});
			});
	};

	return (
		<Form className="w-full" onSubmit={handleSubmit}>
			<Input
				aria-label="Email"
				isRequired
				name="email"
				placeholder="Введите email"
				type="email"
				value={formData.email}
				classNames={{
					inputWrapper: "bg-default-100",
					input: "text-sm focus:outline-none "
				}}
				onChange={(e) => setFormData({ ...formData, email: e.target.value })}
				validate={(value) => {
					if (!value) return "Почта обязательна";
					if (!validateEmail(value)) return "Некорректный email";
					return null;
				}}
			/>
			<Input
				isRequired
				name="password"
				placeholder="Введите пароль"
				type="password"
				value={formData.password}
				classNames={{
					inputWrapper: "bg-default-100",
					input: "text-sm focus:outline-none "
				}}
				onChange={(e) => setFormData({ ...formData, password: e.target.value })}
				validate={(value) => {
					if (!value) return "Пароль обязателен";
					if (value.length < 6) return "Пароль должен быть не менее 6 символов";
					return null;
				}}
			/>
			<Input
				isRequired
				name="confirmPassword"
				placeholder="Подтвердите пароль"
				type="password"
				value={formData.confirmPassword}
				classNames={{
					inputWrapper: "bg-default-100",
					input: "text-sm focus:outline-none "
				}}
				onChange={(e) =>
					setFormData({ ...formData, confirmPassword: e.target.value })
				}
				validate={(value) => {
					if (!value) return "Пароль для подтверждения обязателен";
					if (value !== formData.password) return "Пароли не совпадают";
					return null;
				}}
			/>

			<div className="flex w-[100%] gap-4 items-center pt-8 justify-center">
				<Button variant="light" onPress={onClose}>
					Отмена
				</Button>
				<Button color="primary" type="submit">
					Зарегистрироваться
				</Button>
			</div>
		</Form>
	);
};

export default RegisterForm;
