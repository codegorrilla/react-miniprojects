import React from "react";

const InputTask = ({ addTask, ref }) => {
	return (
		<div>
			<div className='flex item-center my-7 bg-gray-200 rounded-full'>
				<input
					ref={ref}
					type='text'
					placeholder='Add your task'
					className='bg-transparent border-0 outlne-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600 focus:outline-none'
				/>
				<button
					className='border-none rounded-full bg-orange-600 w-32 h-14 text-white text-lg font-medium cursor-pointer'
					onClick={addTask}>
					ADD+
				</button>
			</div>
		</div>
	);
};

export default InputTask;
