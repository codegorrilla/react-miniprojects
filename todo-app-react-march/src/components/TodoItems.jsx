import React, { useRef } from "react";
import ConfirmModal from "./ConfirmModal";
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete.png";

const TodoItems = ({ text, id, isComplete, deleteTodo, toggleTasks }) => {
	const modal = useRef();

	const handleOpenModal = () => {
		modal.current.open();
	};

	const handleCloseModal = () => {
		modal.current.close();
	};

	const modalActions = (
		<>
			<button
				onClick={() => deleteTodo(id)}
				className='rounded-full bg-red-600 px-4 py-2 text-white cursor-pointer'>
				Delete Task
			</button>
			<button
				className='rounded-full bg-stone-700 px-4 py-2 text-white cursor-pointer'
				onClick={handleCloseModal}>
				Close
			</button>
		</>
	);
	return (
		<>
			<ConfirmModal
				ref={modal}
				title='Confirm delete'
				actions={modalActions}
			/>
			<div className='flex items-center my-3 gap-2'>
				<div
					onClick={() => {
						toggleTasks(id);
					}}
					className='flex flex-1 items-center cursor-pointer'>
					<img
						src={isComplete ? tick : not_tick}
						alt=''
						className='w-7'
					/>
					<p
						className={`${isComplete ? "text-gray-300 line-through" : "text-slate-700"} ml-4 text-[17px]`}>
						{text}
					</p>
				</div>
				<img
					src={delete_icon}
					alt=''
					className='w-3.5 cursor-pointer'
					onClick={handleOpenModal}
				/>
			</div>
		</>
	);
};

export default TodoItems;
