import { ReactNode } from "react";

interface Props {
	title: ReactNode;
	content: ReactNode;
	footer?: ReactNode;
	className?: string;
	backgroundColor?: string;
}

const ModalComponent = ({
	title,
	content,
	footer,
	backgroundColor,
	className
}: Props) => {
	return (
		<div
			className={`flex flex-col gap-8 px-6 pt-8 pb-4 w-[400px] ${
				backgroundColor || "bg-indigo-200"
			} rounded-2xl ${className}`}
		>
			{title}
			{content}
			{/* {footer} */}
		</div>
	);
};

export default ModalComponent;
